'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { initSessionTracking } from '@/lib/utils/tracking';
import { areCookiesAccepted } from '@/components/CookieConsent';
export default function SessionTracker() {
 const pathname=usePathname();
 useEffect(()=>{
  if((pathname?.startsWith('/admin') || pathname?.startsWith('/workspace-8df75bdc2a'))) return;
  const start=()=>{if(areCookiesAccepted())initSessionTracking();};
  start();
  window.addEventListener('fpl-analytics-consent-changed',start);
  return ()=>window.removeEventListener('fpl-analytics-consent-changed',start);
 },[pathname]);
 return null;
}
