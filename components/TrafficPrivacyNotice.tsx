'use client';
import { useState } from 'react';
import { setAnalyticsConsent } from './CookieConsent';
export default function TrafficPrivacyNotice({draft=false}:{draft?:boolean}){
 const [status,setStatus]=useState('');
 return <section className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed" aria-label="Site traffic analytics">
 <h2 className="mb-2 text-base font-semibold">{draft?'Proposed traffic notice / Projekt informacji o ruchu':'Site traffic analytics / Analityka ruchu w witrynie'}</h2>
 <p lang="en">If you accept analytics, we count page views, approximate browser-tab visits and WhatsApp link clicks. We use short-lived random codes to avoid double counting and keep daily totals without visitor identifiers. This counter does not store IP addresses, visited URLs, phone numbers or message text. A WhatsApp click does not mean a message was sent.</p>
 <p lang="pl" className="mt-3">Po wyrażeniu zgody na analitykę zliczamy wyświetlenia stron, przybliżone wizyty w kartach przeglądarki i kliknięcia linków do WhatsAppa. Krótkotrwałe losowe kody zapobiegają podwójnemu zliczaniu. Zachowujemy dzienne sumy bez identyfikatorów odwiedzających. Ten licznik nie zapisuje adresów IP, adresów odwiedzonych stron, numerów telefonu ani treści wiadomości. Kliknięcie nie oznacza wysłania wiadomości.</p>
 <div className="mt-4 flex flex-wrap gap-3">{['accepted','rejected'].map(choice=><button key={choice} type="button" className="rounded border border-slate-300 bg-white px-3 py-2 font-semibold" onClick={()=>{if(!draft)setAnalyticsConsent(choice==='accepted'?'accepted':'rejected');setStatus(choice==='accepted'?'Analytics accepted / Analityka zaakceptowana':'Analytics declined / Analityka odrzucona');}}>{choice==='accepted'?'Accept analytics / Akceptuję analitykę':'Reject analytics / Odrzucam analitykę'}</button>)}<span role="status">{status}</span></div>
 </section>;
}
