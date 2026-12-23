import Link from 'next/link';
import Container from '@/components/layout/Container';
import GlassBlob from '@/components/ui/animated/GlassBlob';
import { heroContent } from '@/lib/content';
import HeroQuestionnaire from '@/components/ui/HeroQuestionnaire';
import CountUp from '@/components/ui/animated/CountUp';
import { CLIENT_COUNT } from '@/lib/content/shared/client-stats';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS_URL } from '@/lib/content/shared/google-reviews';

const journey = ['Pick your service', 'Quick WhatsApp check', 'We handle the office'];

function EnquiryNavigation() {
  return (
    <nav aria-label="Type of enquiry" className="relative mb-3 grid grid-cols-2 rounded-[12px] border border-[#E2E8F0] bg-slate-100 p-1">
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[10px] bg-navy shadow-sm transition-transform duration-200 ease-out motion-reduce:transition-none" />
      <a href="#individual-enquiry" aria-current="true" className="relative z-10 flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-[10px] px-2 py-2 text-center text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm">
        <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10" cy="6" r="2.5"/><path d="M5.5 15c0-2.4 2-4 4.5-4s4.5 1.6 4.5 4v1h-9z" strokeLinejoin="round"/></svg>
        For Individuals
      </a>
      <Link href="/companies" prefetch className="relative z-10 flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-[10px] px-2 py-2 text-center text-xs font-semibold text-slate-600 transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm">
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
    <section className="relative overflow-hidden bg-[#f6f5f4] py-5 sm:py-12 xl:py-14">
      <GlassBlob color="#fdeee7" size={480} top="8%" left="-8%" delay={0} duration={27} blur={20} opacity={0.25} />
      <GlassBlob color="#fce4d6" size={420} top="15%" right="-5%" delay={1.5} duration={31} blur={18} opacity={0.22} />
      <GlassBlob color="#fdd5c4" size={350} bottom="10%" right="5%" delay={3} duration={25} blur={16} opacity={0.20} />
      <GlassBlob color="#fcc9b3" size={300} bottom="20%" left="8%" delay={2} duration={28} blur={16} opacity={0.18} />
      <GlassBlob color="#fbd4c0" size={220} top="50%" left="30%" delay={4} duration={24} blur={14} opacity={0.15} />
      <GlassBlob color="#fdeee7" size={180} bottom="35%" right="28%" delay={3.5} duration={26} blur={12} opacity={0.12} />

      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white/95 via-white/50 to-transparent pointer-events-none z-0" />

      <Container className="relative z-10">
        <div className="grid items-stretch gap-y-5 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] lg:gap-x-8 xl:gap-x-12">
          <div className="flex min-w-0 flex-col lg:min-h-[640px] lg:pr-2">
            <p className="mb-4 hidden w-fit items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 lg:inline-flex">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              Warsaw &amp; Katowice Offices · Individuals &amp; Companies
            </p>

            <h1 className="fpl-hero-headline font-display text-hero-display text-navy max-sm:text-[36px]" style={{ fontFamily: "'Fraunces'", fontWeight: 400 }}>
              {heroContent.title.line1}<br />
              <span className="text-primary italic">partner</span> in Poland
            </h1>
            <h2 className="sr-only">{heroContent.subtitle}</h2>

            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 lg:hidden">
              <span className="tracking-wide text-amber-500" aria-hidden="true">★★★★★</span>
              <span className="font-semibold text-navy">{CLIENT_COUNT.toLocaleString('en-US')}+ clients</span>
              <span aria-hidden="true" className="text-slate-300">|</span>
              <span>Warsaw &amp; Katowice</span>
            </p>

            <div className="fpl-hero-support mt-4 hidden max-w-xl lg:block">
              <p className="text-body-large leading-relaxed text-gray-700">{intro}</p>
              {disclosure && <p className="mt-2 text-sm leading-relaxed text-gray-700">{disclosure}</p>}
            </div>

            <ul aria-label="Foreigners.pl at a glance" className="mt-6 hidden grid-cols-3 divide-x divide-[#E2E8F0] border-y border-[#E2E8F0] py-4 lg:grid">
              <li className="min-w-0 pr-4">
                <div className="font-display text-3xl leading-tight text-navy">
                  <CountUp value={CLIENT_COUNT} suffix="+" duration={3200} delay={450} />
                </div>
                <p className="mt-1 text-sm leading-snug text-gray-700">Clients assisted</p>
              </li>
              <li className="min-w-0 px-4">
                <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" aria-label={`${GOOGLE_RATING} Google rating from ${GOOGLE_REVIEW_COUNT} reviews (opens in a new tab)`} className="block min-h-11 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                  <span className="font-display text-3xl leading-tight text-navy">{GOOGLE_RATING} <span className="align-middle text-lg tracking-wide text-amber-500" aria-hidden="true">★★★★★</span></span>
                  <span className="mt-1 block text-sm leading-snug text-gray-700">Google · {GOOGLE_REVIEW_COUNT} reviews</span>
                </a>
              </li>
              <li className="min-w-0 pl-4">
                <a href="#offices" className="block min-h-11 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                  <span className="font-display text-3xl leading-tight text-navy">2 offices</span>
                  <span className="mt-1 block text-sm leading-snug text-gray-700">In-person offices · Warsaw &amp; Katowice</span>
                </a>
              </li>
            </ul>

            <ol aria-label="How to get started" className="mt-6 hidden flex-wrap gap-x-4 gap-y-2 lg:flex">
              {journey.map((label, index) => (
                <li key={label} className="flex items-center gap-2 text-sm font-semibold leading-snug text-navy">
                  {index > 0 && <span aria-hidden="true" className="mr-0.5 text-gray-400">›</span>}
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-red-200 bg-white text-xs text-primary">{index + 1}</span>
                  {label}
                </li>
              ))}
            </ol>

            <Link
              href="/companies"
              prefetch
              className="mt-auto hidden items-center justify-between gap-4 rounded-[14px] bg-navy px-5 py-4 text-white shadow-[0_8px_24px_rgba(11,30,54,0.18)] transition-transform duration-200 hover:-translate-y-px active:scale-[0.98] motion-reduce:transform-none lg:flex"
            >
              <span className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-[10px] bg-white/10">
                  <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 20V8l8-4 8 4v12" /><path d="M9 20v-6h6v6" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-red-200">For Companies</span>
                  <span className="mt-1 block font-display text-lg leading-tight">Hiring foreign employees in Poland?</span>
                  <span className="mt-1 block text-sm text-slate-300">Work permits, TRC &amp; HR compliance</span>
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy">
                Explore B2B <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>

          <div id="consultation" className="scroll-mt-24">
            <div id="individual-enquiry" tabIndex={-1} className="relative mx-auto w-full max-w-[548px] rounded-[18px] bg-[#eef1f4] p-2 focus-visible:outline-2 focus-visible:outline-navy sm:p-4 lg:p-5">
              <div className="relative mx-auto w-full max-w-md">
                <HeroQuestionnaire enquiryNavigation={<EnquiryNavigation />} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
