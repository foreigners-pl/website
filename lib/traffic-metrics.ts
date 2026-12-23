export type TrafficKind = 'pageview'|'whatsapp';
export type TrafficDay = {day:string;pageviews:number;sessions:number;whatsapp:number};
export type TrafficReport = {state:'off'|'unavailable'|'ready'; since?:string; days?:TrafficDay[]};
export const trafficUuid=/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;
export const trafficBot = /bot\b|crawler|spider|headless|lighthouse|facebookexternalhit|facebookcatalog|tiktokspider|slurp|preview|pagespeed/i;
export function trafficPath(path:string){
 return path.startsWith('/') && !/^\/(?:api|admin|workspace-8df75bdc2a|sign|client-agreement|_next|campaign-review|traffic-review)(?:\/|$)/i.test(path) && !/\.[a-z0-9]{2,8}$/i.test(path);
}
export function whatsAppLink(href:string){
 try{const u=new URL(href);return u.protocol==='https:' && ['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(u.hostname) && !u.port && !u.username && !u.password;}catch{return false;}
}
