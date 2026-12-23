'use client';

import { useSyncExternalStore } from 'react';
import { resetTrafficConsent } from '@/lib/track-traffic';
import { clearCampaignArrivalState } from '@/lib/track-campaign-arrival';
import { usePathname } from 'next/navigation';

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener('fpl-analytics-consent-changed', onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener('fpl-analytics-consent-changed', onStoreChange);
  };
}

function getShowBanner() {
  return !localStorage.getItem('cookie-consent');
}

export default function CookieConsent() {
  const pathname = usePathname();
  const showBanner = useSyncExternalStore(subscribe, getShowBanner, () => false);

  const acceptCookies = () => { setAnalyticsConsent('accepted'); };
  const rejectCookies = () => { setAnalyticsConsent('rejected'); };

  if (!showBanner || (pathname?.startsWith('/admin') || pathname?.startsWith('/workspace-8df75bdc2a'))) return null;

  return (
    <section aria-labelledby="cookie-consent-heading" className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E2E8F0] bg-white/95 px-3 py-2 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <p id="cookie-consent-heading" className="min-w-0 text-xs leading-snug text-slate-600 sm:text-sm">
          We use cookies.{' '}
          <a href="/privacy-policy" className="font-semibold text-primary hover:underline">
            Privacy Policy
          </a>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={rejectCookies}
            className="inline-flex min-h-9 items-center rounded-full border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-navy transition-transform duration-150 active:scale-[0.98] motion-reduce:active:scale-100 sm:px-4 sm:text-sm"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={acceptCookies}
            className="inline-flex min-h-9 items-center rounded-full bg-navy px-3 text-xs font-semibold text-white transition-transform duration-150 active:scale-[0.98] motion-reduce:active:scale-100 sm:px-4 sm:text-sm"
          >
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}

export function areCookiesAccepted(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('cookie-consent') === 'accepted';
}

export function setAnalyticsConsent(status: 'accepted'|'rejected') {
  localStorage.setItem('cookie-consent',status);
  localStorage.setItem('cookie-consent-date',new Date().toISOString());
  if(status==='rejected'){
    clearCampaignArrivalState();
    resetTrafficConsent();
    ['landing-page','returning-visitor','has-visited'].forEach(k=>localStorage.removeItem(k));
    ['session-start','pages-viewed'].forEach(k=>sessionStorage.removeItem(k));
  }
  window.dispatchEvent(new Event('fpl-analytics-consent-changed'));
}
