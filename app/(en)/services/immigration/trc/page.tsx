import type { Metadata } from 'next';
import { organizationReference } from '@/lib/structured-data';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';

const PAGE = 'https://foreigners.pl/services/immigration/trc';
const title = 'Temporary Residence Card (TRC) Assistance in Poland';
const description = 'Get help with your Polish temporary residence permit (karta pobytu). Foreigners.pl supports new TRC applications, renewals and pending cases. Contact us on WhatsApp.';

export const metadata: Metadata = {
  title: title + ' | Foreigners.pl',
  description,
  alternates: { canonical: '/services/immigration/trc', languages: { en: '/services/immigration/trc', pl: '/pl/karta-pobytu', 'x-default': '/services/immigration/trc' } },
  openGraph: { title, description, url: PAGE, siteName: 'Foreigners.pl', type: 'website', images: ['/branding/logo.png'] },
};

const WHATSAPP = 'https://wa.me/48736286264';
const wa = (text: string) => WHATSAPP + '?text=' + encodeURIComponent(text);
const generalContact = wa('Hello Foreigners.pl, I would like assistance with my temporary residence permit (TRC) in Poland.');

const options = [
  { number: '01', title: 'First application', text: 'You are applying for a TRC for the first time and need help preparing your file.', message: 'Hello Foreigners.pl, I need help with my first TRC application in Poland.' },
  { number: '02', title: 'Renewal or change', text: 'Your current permit is ending, or your circumstances have changed.', message: 'Hello Foreigners.pl, I need help with a TRC renewal or change of circumstances.' },
  { number: '03', title: 'Already applied?', text: 'You have an application in progress and need your case reviewed.', message: 'Hello Foreigners.pl, I have already applied for a TRC and need help reviewing my pending case.' },
];

const grounds = [
  { number: '01', title: 'Work in Poland', description: 'Employment-based residence, employer documents and the applicable residence and work permit route.' },
  { number: '02', title: 'Studies', description: 'Help identifying the documents relevant to your course and residence status.' },
  { number: '03', title: 'Family', description: 'Support assessing residence options linked to your family situation and documents.' },
  { number: '04', title: 'Business and other grounds', description: 'Review your circumstances to identify the appropriate route and the evidence it requires.' },
];

const steps = [
  { title: 'Tell us about your situation', description: 'We review your purpose of stay, current documents and any approaching deadlines.' },
  { title: 'Agree the scope', description: 'We explain the next steps, what you need to provide and the service fee before you decide.' },
  { title: 'Prepare the application', description: 'We help organize the evidence and guide you through the applicable filing procedure.' },
  { title: 'Follow the agreed plan', description: 'Depending on your package, we help with communication, office requests and next steps.' },
];

const faq = [
  { q: 'What is a TRC in Poland?', a: <>A temporary residence permit authorises a qualifying foreign national to stay in Poland for a specified period. The temporary residence card (karta pobytu) is the document issued after the permit is granted. Eligibility and work rights depend on the type of permit. See the <a className="text-primary underline" href="https://mos.cudzoziemcy.gov.pl/en/how-to-get-started/">official MOS overview</a>.</> },
  { q: 'Can Foreigners.pl submit my application for me?', a: <>Most new residence permit applications have been filed electronically through MOS since 27 April 2026. Applicants generally must personally sign and submit their application. We can help prepare your file and guide you through the process. <a className="text-primary underline" href="https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system">Official MOS guidance.</a></> },
  { q: 'How long does a TRC application take?', a: <>Processing depends on your circumstances and the office. The ordinary statutory decision deadline is affected by current special rules; it is not a guaranteed waiting time. Read our <Link className="text-primary underline" href="/blog/poland-trc-after-application-2027">current TRC processing and next-steps guide</Link> for details.</> },
  { q: 'Can I stay in Poland while my application is pending?', a: <>A correctly filed application during lawful stay can protect further residence until a final decision, subject to formal conditions. It does not itself confer unrestricted travel or work rights. Check your individual situation before travelling or changing work. <a className="text-primary underline" href="https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/">Official single-permit guidance.</a></> },
  { q: 'Can you help if I already applied?', a: <>Yes. Depending on the facts and agreed scope, we can review your pending application, identify missing documents and explain possible next steps. We cannot guarantee a faster decision or approval.</> },
  { q: 'Do you help clients outside Katowice?', a: <>We assist foreigners across Poland. We offer remote support and appointments at our <Link className="text-primary underline" href="/services/immigration/trc-katowice">Katowice office</Link> and <Link className="text-primary underline" href="/services/immigration/trc-warsaw">Warsaw office</Link>. Please arrange visits in advance.</> },
];

const structured = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': PAGE + '#service',
      name: title,
      description,
      serviceType: 'Temporary residence permit assistance',
      url: PAGE,
      provider: organizationReference,
      areaServed: { '@type': 'Country', name: 'Poland' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://foreigners.pl/' },
        { '@type': 'ListItem', position: 2, name: 'Immigration', item: 'https://foreigners.pl/services/immigration' },
        { '@type': 'ListItem', position: 3, name: 'TRC Assistance', item: PAGE },
      ],
    },
  ],
};

const btn = 'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
function Arrow() {
  return <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>;
}

function Check() {
  return <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>;
}

function Heading({ eyebrow, children, description }: { eyebrow: string; children: React.ReactNode; description?: string }) {
  return <div className="mb-8 max-w-3xl"><p className="mb-3 text-eyebrow font-semibold text-primary">{eyebrow}</p><h2 className="font-display text-3xl leading-tight text-navy md:text-5xl">{children}</h2>{description && <p className="mt-4 text-lg leading-relaxed text-gray-600">{description}</p>}</div>;
}

export default function TrcServicePage() {
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
      <main className="min-h-screen bg-[#f7f7f7]">
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
          <Container>
            <Link href="/pl/karta-pobytu" hrefLang="pl" lang="pl" className="mb-5 inline-block text-sm font-semibold text-primary underline">Karta pobytu: czytaj po polsku →</Link>
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12">
              <Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span>
              <Link href="/services/immigration" className="hover:text-primary">Immigration</Link><span aria-hidden="true">/</span>
              <span aria-current="page" className="font-medium text-navy">TRC assistance</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary"><span className="h-2 w-2 rounded-full bg-primary" /> RESIDENCE IN POLAND</div>
                <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Temporary Residence Card <span className="text-primary">(TRC)</span> assistance in Poland.</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Applying for a residence permit, renewing your status or dealing with a pending case? Get practical help with your Polish temporary residence permit (karta pobytu), including documents and the next steps.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a className={btn + ' bg-navy text-white hover:bg-navy-hover'} href={generalContact} target="_blank" rel="noopener noreferrer">Contact us on WhatsApp <Arrow /></a>
                  <a className={btn + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'} href="#services">Explore TRC support</a>
                </div>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-600">
                  <li className="flex items-center gap-2"><Check /> Support in English</li>
                  <li className="flex items-center gap-2"><Check /> Across Poland</li>
                  <li className="flex items-center gap-2"><Check /> Clear scope before you pay</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-navy p-5 text-white shadow-xl sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div><p className="text-xs font-semibold tracking-[0.16em] text-red-200 uppercase">Start here</p><h2 className="mt-2 font-display text-2xl leading-tight text-white sm:text-3xl">Where are you in the process?</h2></div>
                  <div aria-hidden="true" className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex"><svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 10h4m-4 4h8m1-4h.01"/></svg></div>
                </div>
                <div className="space-y-3">
                  {options.map(o => (
                    <a key={o.number} href={wa(o.message)} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-red-100">{o.number}</span>
                      <div className="min-w-0 flex-1"><p className="font-semibold text-white">{o.title}</p><p className="mt-1 text-sm leading-relaxed text-gray-200">{o.text}</p></div>
                      <Arrow />
                    </a>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-relaxed text-gray-300">Choose the option that fits your case. You'll be taken to WhatsApp to speak with our team.</p>
              </div>
            </div>
          </Container>
        </section>

        <section id="services" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading eyebrow="How we can help" description="Your documents and the legal route depend on why you live in Poland. We start by understanding your situation.">TRC support for different circumstances.</Heading>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {grounds.map(g => <article key={g.number} className="flex flex-col rounded-2xl border border-gray-200 bg-[#fafafa] p-5 md:p-6"><span className="mb-5 text-sm font-semibold text-primary">{g.number}.</span><h3 className="font-display text-2xl leading-tight text-navy">{g.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{g.description}</p></article>)}
            </div>
            <div className="mt-7 grid gap-5 rounded-2xl border border-gray-200 bg-[#f7f7f7] p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div><h3 className="font-display text-2xl text-navy">Already waiting for a decision?</h3><p className="mt-2 max-w-2xl text-gray-600">We can assess your existing file and discuss whether case takeover or other support makes sense.</p></div>
              <Link href="/services/immigration/trc-takeover" className={btn + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'}>Explore TRC takeover support <Arrow /></Link>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <Heading eyebrow="The process">From the first conversation to your next step.</Heading>
            <div className="grid gap-4 md:grid-cols-4">
              {steps.map((step,i) => <article key={step.title} className="relative rounded-2xl border border-gray-200 bg-white p-6"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-semibold text-white">{i+1}</span><h3 className="font-display text-xl leading-tight text-navy">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{step.description}</p></article>)}
            </div>
            <div className="mt-7 rounded-2xl border border-red-200 bg-red-50/60 p-5 text-gray-700">
              <p className="font-semibold text-navy">Online filing through MOS</p>
              <p className="mt-1 text-sm leading-relaxed">Since 27 April 2026 most new residence applications are filed online. We assist with preparation and guidance; applicants generally sign and submit their own application. Read the <a href="https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system" className="font-semibold text-primary underline">official Office for Foreigners guidance</a> before filing.</p>
            </div>
          </Container>
        </section>

        <section className="bg-white py-14 md:py-20">
          <Container>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <Heading eyebrow="Documents" description="The exact checklist depends on your residence ground. These are common starting points, not a complete list.">What should you prepare?</Heading>
                <ul className="space-y-3 text-gray-700">
                  {['Valid passport and copies', 'Evidence of the purpose of your stay', 'Digital biometric photograph', 'Relevant employer, study or family documents', 'Any earlier decisions or letters from the immigration office'].map(t => <li key={t} className="flex items-start gap-3"><Check /><span>{t}</span></li>)}
                </ul>
                <p className="mt-5 text-sm text-gray-600">We recommend checking your eligibility and documentation before filing. <Link href="/documents" className="font-semibold text-primary underline">Explore our document resources.</Link></p>
                <p className="mt-3 text-sm text-gray-600">Applying for residence based on employment? <Link href="/services/immigration/trc-work-checklist" className="font-semibold text-primary underline">Use our work-based MOS application checklist.</Link></p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 md:p-8">
                <p className="mb-2 text-eyebrow font-semibold text-primary">Pricing &amp; fees</p>
                <h2 className="font-display text-3xl text-navy">Know what you are paying for.</h2>
                <p className="mt-4 leading-relaxed text-gray-600">Our professional service fee depends on the support you need. We'll explain the quote and the agreed scope first.</p>
                <div className="my-6 space-y-3 border-y border-gray-200 py-5">
                  <div className="flex items-start justify-between gap-3 text-sm"><span className="text-gray-600">Professional assistance</span><span className="text-right font-semibold text-navy">Request a quote</span></div>
                  <div className="flex items-start justify-between gap-3 text-sm"><span className="text-gray-600">Government charges</span><span className="text-right font-semibold text-navy">Separate from service fee</span></div>
                </div>
                <a href={generalContact} target="_blank" rel="noopener noreferrer" className={btn + ' w-full bg-navy text-white hover:bg-navy-hover'}>Ask for your TRC quote <Arrow /></a>
                <p className="mt-3 text-center text-xs text-gray-500">Confirm the final quote with our team before proceeding.</p>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <Heading eyebrow="Frequently asked questions">What you need to know about TRC.</Heading>
              <div className="space-y-3">
                {faq.map(item => <details key={item.q} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{item.q}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 transition-transform">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{item.a}</div></details>)}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-gray-500">General information as of December 2026. The relevant authorities decide eligibility and processing time. We do not promise a decision date or guaranteed approval.</p>
            </div>
          </Container>
        </section>

        <section className="bg-navy py-14 text-white md:py-16">
          <Container>
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div><p className="mb-2 text-eyebrow font-semibold text-red-200">Your trusted partner in Poland</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Let's talk about your TRC.</h2><p className="mt-3 text-gray-200">Tell us where you are in the process and we'll help you understand your options.</p></div>
              <a href={generalContact} target="_blank" rel="noopener noreferrer" className={btn + ' shrink-0 bg-white text-navy hover:bg-red-50'}>Contact us on WhatsApp <Arrow /></a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
