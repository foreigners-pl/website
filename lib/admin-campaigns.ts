export interface Campaign {
 id:string;created_at:string;name:string;landing_path:string;utm_source:string;utm_medium:string;utm_campaign:string;utm_content:string|null;utm_term:string|null;
}
export function campaignUrl(c:Campaign) {
 const u=new URL(c.landing_path,'https://foreigners.pl');
 u.searchParams.set('utm_source',c.utm_source);u.searchParams.set('utm_medium',c.utm_medium);u.searchParams.set('utm_campaign',c.utm_campaign);u.searchParams.set('utm_id',c.id);
 if(c.utm_content)u.searchParams.set('utm_content',c.utm_content);
 if(c.utm_term)u.searchParams.set('utm_term',c.utm_term);
 return u.toString();
}
