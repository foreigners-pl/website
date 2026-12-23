'use client';

import { useState, useEffect } from 'react';
import { resetTrafficConsent } from '@/lib/track-traffic';
import { clearCampaignArrivalState } from '@/lib/track-campaign-arrival';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/buttons';
import { theme } from '@/lib/theme';

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Check if user has already accepted/rejected cookies
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setShowBanner(true);
  }, []);

  const acceptCookies = () => { setAnalyticsConsent('accepted');setShowBanner(false); };
  const rejectCookies = () => { setAnalyticsConsent('rejected');setShowBanner(false); };

  if (!showBanner || (pathname?.startsWith('/admin') || pathname?.startsWith('/workspace-8df75bdc2a'))) return null;

  return (
    <section aria-labelledby="cookie-consent-heading" className="fixed bottom-0 left-0 right-0 z-50 max-h-[65dvh] overflow-auto border-t-2 border-gray-200 bg-white p-3 shadow-2xl md:p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <h3 id="cookie-consent-heading" className={`${theme.fontSize.lg} ${theme.fontWeight.bold} text-gray-900 mb-2`}>
               We use cookies
            </h3>
            <p className={`${theme.fontSize.sm} text-gray-600 leading-relaxed`}>
              Optional analytics help us understand how people use this site. Choose Accept to allow analytics or Reject to continue without them.
              {' '}
              <a href="/privacy-policy" className="text-primary hover:underline">
                Privacy policy
              </a>
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Button
              variant="secondary"
              size="md"
              onClick={rejectCookies}
            >
              Reject
            </Button>
            <Button
              variant="navy"
              size="md"
              onClick={acceptCookies}
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper function to check if cookies are accepted (use this before tracking)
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
