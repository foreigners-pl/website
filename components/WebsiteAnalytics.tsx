'use client';
import { Analytics } from '@vercel/analytics/next';
import { areCookiesAccepted } from '@/components/CookieConsent';
export default function WebsiteAnalytics(){
 return <Analytics beforeSend={event=> {
  try {const u=new URL(event.url,window.location.origin);if((u.pathname.startsWith('/admin')||u.pathname.startsWith('/workspace-8df75bdc2a'))||!areCookiesAccepted())return null;}catch{return null;}
  return event;
 }}/>;
}
