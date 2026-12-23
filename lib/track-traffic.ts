import { trafficPath, whatsAppLink, type TrafficKind } from './traffic-metrics';
const key='fpl-traffic-tab-session';
const maxIdle=30*60_000;
let active=false;
let prevPath:string|null=null;
const allow=()=>active && localStorage.getItem('cookie-consent')==='accepted' && trafficPath(location.pathname);
export function setTrafficActive(enabled:boolean){active=enabled;}
export function resetTrafficConsent(){
 try{sessionStorage.removeItem(key);}catch{}
 prevPath=null;
}
async function event(kind:TrafficKind){
 try{
  if(!allow())return;
  const now=Date.now(),prev=JSON.parse(sessionStorage.getItem(key)||'null');
  const session=prev && now>=prev.at && now-prev.at<maxIdle ? prev.id : crypto.randomUUID();
  const id=crypto.randomUUID();
  sessionStorage.setItem(key,JSON.stringify({id:session,at:now}));
  const send=()=>fetch('/api/traffic-event',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({kind,session,id})});
  try{await send();}catch{if(allow())await send();}
 }catch{}
}
export function resetTrafficPage(){prevPath=null;}
export function trackPageView(path:string){
 if(!allow() || !trafficPath(path) || prevPath===path)return;
 prevPath=path;
 void event('pageview');
}
export function trackWhatsAppHandoff(trusted:boolean){
 if(trusted)void event('whatsapp');
}
export function listenWhatsAppClick(e:MouseEvent){
 if(!e.isTrusted || (e.type==='auxclick' ? e.button!==1 : e.button!==0))return;
 const target=e.target instanceof Element ? e.target.closest('a[href]') : null;
 if(!target || !whatsAppLink(target.getAttribute('href')||''))return;
 queueMicrotask(()=>{if(!e.defaultPrevented)trackWhatsAppHandoff(true);});
}
