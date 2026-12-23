import TrafficTracker from '@/components/TrafficTracker';
import { trafficEnabled } from '@/lib/traffic-server';
import '../fonts.css';
import '../globals.css';
import 'flag-icons/css/flag-icons.min.css';
import CookieConsent from '@/components/CookieConsent';
import SessionTracker from '@/components/SessionTracker';
import WebsiteAnalytics from '@/components/WebsiteAnalytics';
import HashScroll from '@/components/HashScroll';
import RouteProgress from '@/components/RouteProgress';

export const metadata = {
  metadataBase: new URL('https://foreigners.pl'),
  icons: [{ rel: 'icon', url: '/branding/icon.png', type: 'image/png' }, { rel: 'shortcut icon', url: '/branding/icon.png' }],
};

export default function PolishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="font-sans antialiased bg-[#f7f7f7]">
        <SessionTracker campaignTracking={process.env.VERCEL_ENV === 'production' && process.env.FPL_CAMPAIGN_ARRIVALS === 'enabled'} />
        <RouteProgress />
        <HashScroll />
        {children}
        <CookieConsent />
        <WebsiteAnalytics />
        <TrafficTracker enabled={trafficEnabled()} />
      </body>
    </html>
  );
}
