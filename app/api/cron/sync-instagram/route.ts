import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import { authorized, BUCKET, TAG, graphPosts, preparePosts, publishSnapshot, isId, isPath } from '@/lib/instagram/core';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(request: Request) {
  if (!authorized(request.headers.get('authorization'),process.env.CRON_SECRET)) return NextResponse.json({error:'Unauthorized'},{status:401});
  if (process.env.VERCEL_ENV !== 'production' || process.env.INSTAGRAM_SYNC_ENABLED !== 'true') return NextResponse.json({error:'Disabled'},{status:503});
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY, token=process.env.INSTAGRAM_GRAPH_ACCESS_TOKEN, id=process.env.INSTAGRAM_IG_USER_ID;
  if (!url || !key || !token || !isId(id)) return NextResponse.json({error:'Missing configuration'},{status:503});
  const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,signal:AbortSignal.timeout(10000),cache:'no-store'})}});
  const lease=randomUUID(); let claimed=false; let committed=false;
  const bucket=db.storage.from(BUCKET);
  async function prune(keep: Set<string>) {
    // Only our dedicated prefix and exact filename format. Abort bounded scans
    // if unexpected accumulation exists rather than deleting ambiguous objects.
    const dirs=await bucket.list('posts',{limit:100,sortBy:{column:'name',order:'asc'}});
    if (dirs.error || dirs.data.length===100) throw Error('cleanup_scan');
    const orphan:string[]=[];
    for (const dir of dirs.data) {
      if (!isId(dir.name) || dir.id) continue;
      const entries=await bucket.list('posts/'+dir.name,{limit:100});
      if (entries.error || entries.data.length===100) throw Error('cleanup_scan');
      for (const item of entries.data) {
        const path='posts/'+dir.name+'/'+item.name;
        if (item.id && isPath(path) && !keep.has(path)) orphan.push(path);
      }
    }
    if (orphan.length) {const {error}=await bucket.remove(orphan); if(error) throw Error('cleanup_remove');}
  }
  try {
    const claim=await db.rpc('claim_instagram_sync',{p_lease:lease});
    if(claim.error) throw Error('lease'); if(!claim.data) return NextResponse.json({status:'busy'},{status:409});
    claimed=true;
    const old=await db.from('instagram_posts').select('storage_path'); if(old.error) throw Error('read_snapshot');
    await prune(new Set((old.data || []).map(row=>row.storage_path)));
    const posts=await graphPosts(id,token,process.env.INSTAGRAM_GRAPH_API_VERSION || 'v27.0');
    const prepared=await preparePosts(posts);
    await publishSnapshot(prepared,{
      upload:async ({row,bytes})=>{
        const {error}=await bucket.upload(row.storage_path,bytes,{contentType:'image/webp',cacheControl:'3600',upsert:true});
        if(error) throw Error('upload');
      },
      replace:async rows=>{
        const result=await db.rpc('replace_instagram_posts',{p_lease:lease,p_posts:rows});
        if(result.error || result.data!==rows.length) throw Error('replace');
        committed=true;
      },
      invalidate:()=>{revalidateTag(TAG,{expire:0});revalidatePath('/');},
      prune,
    });
    return NextResponse.json({status:'synced',count:prepared.length});
  } catch {
    // Never print provider responses, URLs, captions, credentials or raw errors.
    return NextResponse.json({error:committed?'Snapshot updated; cleanup pending':'Sync failed; previous feed retained'},{status:502});
  } finally {
    if(claimed) await db.rpc('release_instagram_sync',{p_lease:lease}).then(()=>{},()=>{});
  }
}
