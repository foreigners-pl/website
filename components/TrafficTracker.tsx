'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { listenWhatsAppClick,setTrafficActive,trackPageView,resetTrafficPage } from '@/lib/track-traffic';
import { trafficPath } from '@/lib/traffic-metrics';
export default function TrafficTracker({enabled}:{enabled:boolean}) {
 const path=usePathname();
 useEffect(()=>{
  if(!enabled || !trafficPath(path)){resetTrafficPage();return;}
  setTrafficActive(true);
  const view=()=>trackPageView(path);
  view();
  window.addEventListener('fpl-analytics-consent-changed',view);
  document.addEventListener('click',listenWhatsAppClick);
  document.addEventListener('auxclick',listenWhatsAppClick);
  return ()=>{
   setTrafficActive(false);
   window.removeEventListener('fpl-analytics-consent-changed',view);
   document.removeEventListener('click',listenWhatsAppClick);
   document.removeEventListener('auxclick',listenWhatsAppClick);
  };
 },[path,enabled]);
 return null;
}
