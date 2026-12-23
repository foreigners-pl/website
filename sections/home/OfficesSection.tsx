'use client';

import { useEffect, useRef, useState } from 'react';
import Section from '@/components/layout/Section';
import Container from '@/components/layout/Container';
import Tab from '@/components/ui/Tab';
import { FadeIn, SlideIn, AnimatedGradient, GlassBlob } from '@/components/ui/animated';
import { theme } from '@/lib/theme';
import { officesContent } from '@/lib/content';

type Office = {
  name: string;
  heading: string;
  description: string;
  appointmentPrompt: string;
  address: string;
  phone: string;
  email: string;
  mapEmbed: string;
};


function OfficeMap({ office }: { office: Office }) {
  const [state, setState] = useState<'loading' | 'received' | 'slow'>('loading');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    timer.current = setTimeout(() => setState(s => s === 'loading' ? 'slow' : s), 12000);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);
  const mapLink = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(office.name === 'Other' ? 'Poland' : office.address);
  return (
    <>
      <iframe
        src={office.mapEmbed}
        width="100%"
        height="100%"
        className="block min-h-[260px] lg:min-h-[320px]"
        style={{ border: 0 }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title={`${office.name} Office Location`}
        onLoad={() => { if (timer.current) clearTimeout(timer.current); setState('received'); }}
      />
      {state === 'loading' && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-gray-50/95 p-6 text-center">
          <div className="space-y-3">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto size-9 text-navy"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>
            <p className="text-sm font-semibold text-navy" role="status" aria-live="polite">Loading map…</p>
            <div aria-hidden="true" className="relative mx-auto h-1.5 w-32 overflow-hidden rounded-full bg-gray-200"><span className="fpl-map-loading absolute inset-y-0 left-0 w-1/3 rounded-full bg-primary"/></div>
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="pointer-events-auto text-xs font-semibold text-primary underline underline-offset-2">Open in Google Maps</a>
          </div>
        </div>
      )}
      {state === 'slow' && (
        <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-lg bg-white/95 p-3 text-center text-xs text-gray-700 shadow">
          <p role="status" aria-live="polite">The embedded map is taking longer than expected.</p>
          <a href={mapLink} target="_blank" rel="noopener noreferrer" className="pointer-events-auto mt-1 inline-block font-semibold text-primary underline underline-offset-2">Open in Google Maps</a>
        </div>
      )}
    </>
  );
}

export default function OfficesSection() {
  const [activeTab, setActiveTab] = useState<'warsaw' | 'katowice' | 'other'>('warsaw');

  const offices: Record<'warsaw' | 'katowice' | 'other', Office> = officesContent as any;

  const currentOffice = offices[activeTab];
  const mapContainer = useRef<HTMLDivElement>(null);
  const [mapIsNear, setMapIsNear] = useState(false);

  useEffect(() => {
    const container = mapContainer.current;
    if (!container) return;
    if (!('IntersectionObserver' in window)) {
      setMapIsNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      setMapIsNear(true);
    }, { rootMargin: '400px 0px' });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="offices" className="relative overflow-hidden border-t border-[#E2E8F0]">

      <Container className="relative z-10">
        {/* Tabs */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex gap-4 justify-center mb-12 overflow-x-auto pb-2">
            <Tab label="Warsaw" active={activeTab === 'warsaw'} onClick={() => setActiveTab('warsaw')} />
            <Tab label="Katowice" active={activeTab === 'katowice'} onClick={() => setActiveTab('katowice')} />
            <Tab label="Other" active={activeTab === 'other'} onClick={() => setActiveTab('other')} />
          </div>
        </FadeIn>

        {/* Office Content */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl w-full">
            {/* Left Column - Office Info */}
            <SlideIn direction="left" delay={0.2}>
              <div className="space-y-6" id={`${activeTab}-office-info`}>
                <h2 className={`font-display text-section-title font-semibold text-gray-900`}>
                  {currentOffice.heading}
                </h2>
                
                <p className={`text-body-large text-gray-600`}>
                  {currentOffice.description}
                </p>

                <div className="space-y-2">
                  <p className={`${theme.fontSize.base} text-gray-600`}>
                    {currentOffice.appointmentPrompt}
                  </p>
                  <a 
                    href={'https://wa.me/48736286264?text=' + encodeURIComponent(activeTab === 'other' ? 'Hello Foreigners.pl, I would like to arrange a remote consultation.' : 'Hello Foreigners.pl, I would like to arrange an appointment in ' + currentOffice.name + '.')} 
                    className={`inline-block ${theme.fontSize.base} ${theme.fontWeight.semibold} text-primary relative group transition-all`}
                  >
                    {officesContent.appointmentLinkText}
                    <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </a>
                </div>

                <div className="space-y-4 pt-4">
                  <div>
                    <p className={`${theme.fontWeight.semibold} text-gray-900 mb-1`}>Location</p>
                    <p className="text-gray-600">{currentOffice.address}</p>
                  </div>

                  <div>
                    <p className={`${theme.fontWeight.semibold} text-gray-900 mb-1`}>Number (WhatsApp)</p>
                    <a
                      href={`https://wa.me/${currentOffice.phone.replace(/\D/g, '')}`}
                      className="text-primary hover:underline"
                    >
                      {currentOffice.phone}
                    </a>
                  </div>

                  <div>
                    <p className={`${theme.fontWeight.semibold} text-gray-900 mb-1`}>Email</p>
                    <a
                      href={`mailto:${currentOffice.email}`}
                      className="text-primary hover:underline"
                    >
                      {currentOffice.email}
                    </a>
                  </div>
                </div>
              </div>
            </SlideIn>

            {/* Right Column - Map */}
            <SlideIn direction="right" delay={0.3}>
              <div ref={mapContainer} className={`relative w-full h-full min-h-[260px] lg:min-h-[320px] ${theme.radius.lg} overflow-hidden ${theme.shadow.lg}`}>
                {mapIsNear && <OfficeMap key={activeTab} office={currentOffice} />}
                <noscript>
                  <iframe
                    src={currentOffice.mapEmbed}
                    width="100%"
                    height="100%"
                    className="block min-h-[260px] lg:min-h-[320px]"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${currentOffice.name} Office Location`}
                  />
                </noscript>
              </div>
            </SlideIn>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-primary">
          <a href="/services/immigration/trc-katowice" className="hover:underline">TRC assistance in Katowice →</a>
          <a href="/services/immigration/trc-warsaw" className="hover:underline">TRC assistance in Warsaw →</a>
        </div>
      </Container>
    </Section>
  );
}
