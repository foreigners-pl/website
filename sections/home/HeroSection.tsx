import Link from 'next/link';
import Container from '@/components/layout/Container';
import GlassBlob from '@/components/ui/animated/GlassBlob';
import { heroContent } from '@/lib/content';
import HeroQuestionnaire from '@/components/ui/HeroQuestionnaire';
import CountUp from '@/components/ui/animated/CountUp';
import { CLIENT_COUNT } from '@/lib/content/shared/client-stats';
import { GOOGLE_REVIEWS_URL } from '@/lib/content/shared/google-reviews';

const journey = ['Pick your service', 'Send an initial enquiry', 'Agree on next steps'];

function EnquiryNavigation() {
  const linkStyle = 'flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-center text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm';
  return (
    <nav aria-label="Type of enquiry" className="mb-3 grid grid-cols-2 gap-1 rounded-xl border border-gray-200 bg-gray-100 p-1">
      <a href="#individual-enquiry" aria-current="true" className={linkStyle + ' bg-navy text-white shadow-sm'}>
        <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10" cy="6" r="2.5"/><path d="M5.5 15c0-2.4 2-4 4.5-4s4.5 1.6 4.5 4v1h-9z" strokeLinejoin="round"/></svg>
        For Individuals
      </a>
      <Link href="/companies" className={linkStyle + ' text-gray-700 transition-colors hover:bg-white hover:text-navy'}>
        <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 16V4h8v12M3 16h13m-3 0V8h3v8M8 7h2m-2 3h2m-2 3h2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        For Companies
      </Link>
    </nav>
  );
}

export default function HeroSection() {
  const disclosureStart = heroContent.description.indexOf(' Initial WhatsApp');
  const intro = disclosureStart < 0 ? heroContent.description : heroContent.description.slice(0, disclosureStart);
  const disclosure = disclosureStart < 0 ? '' : heroContent.description.slice(disclosureStart + 1);

  return (
    <section className="relative overflow-hidden bg-[#f6f5f4] py-10 sm:py-12 xl:py-14">
      {/* Glass Blobs - More subtle and glassy */}
      <GlassBlob color="#fdeee7" size={480} top="8%" left="-8%" delay={0} duration={27} blur={20} opacity={0.25} />
      <GlassBlob color="#fce4d6" size={420} top="15%" right="-5%" delay={1.5} duration={31} blur={18} opacity={0.22} />
      <GlassBlob color="#fdd5c4" size={350} bottom="10%" right="5%" delay={3} duration={25} blur={16} opacity={0.20} />
      <GlassBlob color="#fcc9b3" size={300} bottom="20%" left="8%" delay={2} duration={28} blur={16} opacity={0.18} />
      
      {/* Additional accent blobs */}
      <GlassBlob color="#fbd4c0" size={220} top="50%" left="30%" delay={4} duration={24} blur={14} opacity={0.15} />
      <GlassBlob color="#fdeee7" size={180} bottom="35%" right="28%" delay={3.5} duration={26} blur={12} opacity={0.12} />

      {/* Gradient fade to white at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white/95 via-white/50 to-transparent pointer-events-none z-0" />

      <Container className="relative z-10">
        <div className="grid items-start gap-y-6 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:gap-x-8 lg:gap-y-0 xl:gap-x-12">
          <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:pt-1">
            <h1 className="fpl-hero-headline mt-1 sm:mt-2 lg:mt-4 font-display text-hero-display text-navy" style={{ fontFamily: "'Fraunces'", fontWeight: 400 }}>
              {heroContent.title.line1}<br />
              <span className="text-primary italic">partner</span> in Poland
            </h1>
            <h2 className="sr-only">{heroContent.subtitle}</h2>
          </div>

          <div id="individual-enquiry" tabIndex={-1} className="relative mx-auto w-full max-w-[548px] scroll-mt-24 border border-transparent p-2.5 focus-visible:outline-2 focus-visible:outline-navy sm:p-5 lg:col-start-2 lg:row-span-5 lg:row-start-1 xl:p-6">
            <div className="relative mx-auto w-full max-w-md">
              <HeroQuestionnaire enquiryNavigation={<EnquiryNavigation />} />
            </div>
          </div>

          <div className="fpl-hero-support max-w-xl lg:col-start-1 lg:row-start-3 lg:mt-6">
            <p className="text-body-large leading-relaxed text-gray-700">{intro}</p>
            {disclosure && <p className="mt-2 text-sm leading-relaxed text-gray-700">{disclosure}</p>}
          </div>

          <div className="flex min-w-0 flex-col lg:col-start-1 lg:row-start-4 lg:mt-6">
            <ul aria-label="Foreigners.pl at a glance" className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1.3fr)] divide-x divide-gray-200 border-y border-gray-200 py-3 sm:py-4">
              <li className="min-w-0 pr-2 sm:pr-4">
                <div className="font-display text-xl leading-tight text-navy sm:text-3xl">
                  <CountUp value={CLIENT_COUNT} duration={3200} delay={450} />
                </div>
                <p className="mt-1 text-xs leading-snug text-gray-700 sm:text-sm">Clients assisted</p>
              </li>
              <li className="min-w-0 px-2 sm:px-4">
                <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" aria-label="Google reviews (opens in a new tab)" className="block min-h-11 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                  <span className="font-display text-xl leading-tight text-navy sm:text-3xl">Google</span>
                  <span className="mt-1 block text-xs leading-snug text-gray-700 sm:text-sm">Read our reviews</span>
                </a>
              </li>
              <li className="min-w-0 pl-2 sm:pl-4">
                <a href="#offices" className="block min-h-11 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                  <span className="font-display text-xl leading-tight text-navy sm:text-3xl">2 offices</span>
                  <span className="mt-1 block text-xs leading-snug text-gray-700 sm:text-sm">Warsaw &amp; Katowice · by appointment</span>
                </a>
              </li>
            </ul>

            <ol aria-label="How to get started" className="mt-5 flex flex-wrap gap-x-3 gap-y-2 sm:gap-x-4 xl:mt-8">
              {journey.map((label, index) => (
                <li key={label} className="flex items-center gap-2 text-xs font-semibold leading-snug text-navy sm:text-sm">
                  {index > 0 && <span aria-hidden="true" className="mr-0.5 hidden text-gray-500 sm:inline">›</span>}
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-red-200 bg-white text-xs text-primary">{index + 1}</span>
                  {label}
                </li>
              ))}
            </ol>

          </div>
        </div>
      </Container>
    </section>
  );
}
