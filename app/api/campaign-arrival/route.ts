import { NextResponse } from 'next/server';
import { sameOrigin } from '@/lib/admin-auth';
import { campaignUuid,readCampaignLanding } from '@/lib/campaign-arrivals';
import { trackingEnabled } from '@/lib/campaign-arrivals-server';
import { getSupabaseAdmin } from '@/lib/supabase';
const respond=(status:number)=>new NextResponse(null,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
export async function POST(request:Request) {
 if(!trackingEnabled())return respond(404);
 if(!sameOrigin(request) || request.headers.get('sec-fetch-site')!=='same-origin') return respond(403);
 if(!request.headers.get('content-type')?.startsWith('application/json'))return respond(415);
 try {
  const reader=request.body?.getReader();
  if(!reader)return respond(400);
  let length=0,text='';
  const decoder=new TextDecoder();
  for(;;){
   const {done,value}=await reader.read();if(done)break;
   length+=value.length;if(length>1024){await reader.cancel();return respond(413);}
   text+=decoder.decode(value,{stream:true});
  }
  text+=decoder.decode();
  const x=JSON.parse(text);
  if(!x || typeof x.url!=='string'||x.url.length>740||typeof x.event!=='string'||!campaignUuid.test(x.event))return respond(400);
  const url=new URL(x.url,'https://foreigners.pl');
  if(url.origin!=='https://foreigners.pl'||url.pathname.length>512||/^\/(admin|api|workspace-8df75bdc2a)(\/|$)/i.test(url.pathname))return respond(400);
  const tag=readCampaignLanding(url);if(!tag)return respond(400);
  const {error}=await getSupabaseAdmin().rpc('fpl_record_campaign_arrival',{p_id:tag.id,p_event:x.event,p_path:tag.path,p_source:tag.source,p_medium:tag.medium,p_campaign:tag.campaign});
  return respond(error?503:204);
 } catch {return respond(400);}
}
