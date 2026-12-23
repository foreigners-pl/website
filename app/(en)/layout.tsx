import TrafficTracker from '@/components/TrafficTracker';
import { trafficEnabled } from '@/lib/traffic-server';
import type { Metadata } from "next";
import "../fonts.css";
import "../globals.css";
import "flag-icons/css/flag-icons.min.css";
// import CustomCursor from "@/components/ui/CustomCursor";
import CookieConsent from "@/components/CookieConsent";
import SessionTracker from "@/components/SessionTracker";
import WebsiteAnalytics from "@/components/WebsiteAnalytics";
import HashScroll from "@/components/HashScroll";
import RouteProgress from "@/components/RouteProgress";
import PublicChrome from "@/components/layout/PublicChrome";



export const metadata: Metadata = {
  metadataBase: new URL('https://foreigners.pl'),
  title: "FOREIGNERS.pl - Your Trusted Partner in Poland",
  description: "Professional immigration and legal services for foreigners in Poland. Residence cards, visas, business setup, and more.",
  icons: [
    { rel: "icon", url: "/branding/icon.png", type: "image/png" },
    { rel: "shortcut icon", url: "/branding/icon.png" },
  ],
  openGraph: {
    title: "FOREIGNERS.pl - Your Trusted Partner in Poland",
    description: "Professional immigration and legal services for foreigners in Poland. Residence cards, visas, business setup, and more.",
    url: "https://foreigners.pl",
    siteName: "FOREIGNERS.pl",
    images: [
      {
        url: "/branding/logo.png",
        width: 1200,
        height: 630,
        alt: "FOREIGNERS.pl - Your Trusted Partner in Poland",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FOREIGNERS.pl - Your Trusted Partner in Poland",
    description: "Professional immigration and legal services for foreigners in Poland. Residence cards, visas, business setup, and more.",
    images: ["/branding/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Fraunces-Italic-VariableFont_SOFT,WONK,opsz,wght.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body
        className={`font-sans antialiased bg-[#f7f7f7]`}
      >
        {/* <CustomCursor /> */}
        <SessionTracker campaignTracking={process.env.VERCEL_ENV === 'production' && process.env.FPL_CAMPAIGN_ARRIVALS === 'enabled'} />
        <RouteProgress />
        <HashScroll />
        <PublicChrome>{children}</PublicChrome>
        <CookieConsent />
        <WebsiteAnalytics />
        <TrafficTracker enabled={trafficEnabled()} />
      </body>
    </html>
  );
}

