export const campaignDedupeMinutes = 30;
export type ArrivalReport = { state:'off'|'unavailable'|'ready'; asOf?:string; since?:string; rows?:{ id:string; d1:number; d7:number; d30:number; d90:number }[] };
export const campaignUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function readCampaignLanding(url:URL) {
 const keys=['utm_id','utm_source','utm_medium','utm_campaign'];
 if(keys.some(k=>url.searchParams.getAll(k).length!==1))return null;
 const [id,source,medium,campaign]=keys.map(k=>url.searchParams.get(k)!);
 const safe=/^[a-zA-Z0-9_.-]{1,100}$/;
 if(!campaignUuid.test(id)||![source,medium,campaign].every(v=>safe.test(v)))return null;
 return { id:id.toLowerCase(), path:url.pathname, source, medium, campaign };
}
