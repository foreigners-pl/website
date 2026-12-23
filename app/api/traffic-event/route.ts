import { NextResponse } from 'next/server';
import { sameOrigin } from '@/lib/admin-auth';
import { getSupabaseAdmin } from '@/lib/supabase';
import { trafficEnabled } from '@/lib/traffic-server';
import { trafficBot,trafficUuid } from '@/lib/traffic-metrics';
const reply=(status:number)=>new NextResponse(null,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
export async function POST(request:Request){
 if(!trafficEnabled())return reply(404);
 if(!sameOrigin(request)||request.headers.get('sec-fetch-site')!=='same-origin')return reply(403);
 const agent=request.headers.get('user-agent');
 if(!agent||trafficBot.test(agent))return reply(204);
 if(!request.headers.get('content-type')?.startsWith('application/json'))return reply(415);
 try{
  const reader=request.body?.getReader();if(!reader)return reply(400);
  let text='',len=0;const decoder=new TextDecoder();
  for(;;){const {done,value}=await reader.read();if(done)break;len+=value.length;if(len>512){await reader.cancel();return reply(413);}text+=decoder.decode(value,{stream:true});}
  const x=JSON.parse(text+decoder.decode());
  if(!x || !['pageview','whatsapp'].includes(x.kind)|| typeof x.id!=='string' || typeof x.session!=='string'|| !trafficUuid.test(x.id)||!trafficUuid.test(x.session))return reply(400);
  const {error}=await getSupabaseAdmin().rpc('fpl_record_site_traffic',{p_kind:x.kind,p_session:x.session,p_id:x.id});
  return reply(error?503:204);
 }catch{return reply(400);}
}
