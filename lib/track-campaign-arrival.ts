import { campaignDedupeMinutes,readCampaignLanding } from './campaign-arrivals';
let attempted=false;
export function clearCampaignArrivalState(){
 try{sessionStorage.removeItem('fpl-recent-campaign-arrival');}catch{}
}
export async function trackCampaignArrival() {
 if(attempted)return;
 const url=new URL(window.location.href), campaign=readCampaignLanding(url);
 if(!campaign)return;
 attempted=true;
 try {
  const storageKey='fpl-recent-campaign-arrival', now=Date.now();
  const previous=JSON.parse(sessionStorage.getItem(storageKey)||'null');
  const repeated=previous?.campaign===campaign.id&&typeof previous.at==='number'&&now-previous.at>=0&&now-previous.at<campaignDedupeMinutes*60_000;
  if(repeated&&previous.sent)return;
  const event=repeated?previous.event:crypto.randomUUID();
  const record={campaign:campaign.id,at:repeated?previous.at:now,event,sent:false};
  sessionStorage.setItem(storageKey,JSON.stringify(record));
  const params=new URLSearchParams({utm_id:campaign.id,utm_source:campaign.source,utm_medium:campaign.medium,utm_campaign:campaign.campaign});
  const response=await fetch('/api/campaign-arrival',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({url:campaign.path+'?'+params,event})});
  if(response.ok && sessionStorage.getItem(storageKey)===JSON.stringify(record))sessionStorage.setItem(storageKey,JSON.stringify({...record,sent:true}));
 } catch { /* Tracking never affects page navigation or enquiries. */ }
}
