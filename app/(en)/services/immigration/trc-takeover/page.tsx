import type { Metadata } from 'next';
import { organizationReference } from '@/lib/structured-data';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';

const PAGE = 'https://foreigners.pl/services/immigration/trc-takeover';
const title = 'TRC Takeover & Delayed Residence Permit Assistance in Poland';
const description = 'Already applied for a temporary residence permit in Poland? Foreigners.pl can review your pending TRC case, assess missing documents and help with next steps. Speak to our team on WhatsApp.';

export const metadata: Metadata = {
  title: title + ' | Foreigners.pl',
  description,
  alternates: { canonical: '/services/immigration/trc-takeover' },
  openGraph: { title, description, url: PAGE, siteName: 'Foreigners.pl', type: 'website', images: ['/branding/logo.png'] },
};

const wa = (message: string) => 'https://wa.me/48736286264?text=' + encodeURIComponent(message);
const contact = wa('Hello Foreigners.pl, I have a pending TRC application and would like to discuss case takeover or delayed-case assistance.');
const situations = [
  { number: '01', title: 'Waiting without an update?', text: 'Your application was submitted, but you have not received meaningful progress information.', message: 'Hello Foreigners.pl, my TRC application is pending and I need help assessing the delay.' },
  { number: '02', title: 'Received an office request?', text: 'The immigration office has asked for more documents or given you a deadline.', message: 'Hello Foreigners.pl, I received a request from the immigration office regarding my TRC case.' },
  { number: '03', title: 'Need a new representative?', text: 'You want to change your existing representative or obtain support for a case you started yourself.', message: 'Hello Foreigners.pl, I need help taking over my existing TRC case.' },
];

const support = [
  { number: '01', title: 'Case assessment', description: 'Review your application, filing history, office correspondence and available case information to identify what may need attention.' },
  { number: '02', title: 'Documents and deadlines', description: 'Identify missing or outdated evidence and relevant deadlines. Discuss changes to employment, address or other circumstances.' },
  { number: '03', title: 'Case takeover', description: 'Where appropriate, arrange representation and agree which communications and follow-up work are included in your service.' },
  { number: '04', title: 'Delay options', description: 'Assess whether a status request, further evidence or a possible legal remedy makes sense in your circumstances.' },
];

const steps = [
  { title: 'Share your case status', description: 'Tell us when and where you applied, your residence ground, and what the office has last communicated.' },
  { title: 'Review the existing file', description: 'We identify urgent issues, missing information and whether takeover or targeted assistance is suitable.' },
  { title: 'Agree your next steps', description: 'We explain the scope and provide a quote before you decide. Any representation is arranged as needed.' },
  { title: 'Work on the agreed plan', description: 'We support preparation, correspondence and follow-up within the agreed scope. The authority decides the outcome and timing.' },
];

const faq = [
  { q: 'What is TRC takeover?', a: <>TRC takeover means obtaining assistance with a residence application that is already pending. It is not a new permit or a guarantee of an earlier decision. We first assess the existing case and agree the appropriate support.</> },
  { q: 'Can I switch representatives after submitting my application?', a: <>In many cases, a representative can assist with later steps within the scope of an appropriate power of attorney. We will assess your existing representation and what needs to be arranged. See the <a className="text-primary underline" href="https://mos.cudzoziemcy.gov.pl/en/categories-information/procedures/personal-action-and-power-of-attorney/">official guidance on representation</a>.</> },
  { q: 'My TRC has been pending for months. Can you speed it up?', a: <>We can assess the file and available options, but cannot promise an earlier decision. Special rules currently affect the deadlines and ordinary remedies for qualifying residence proceedings. See our <Link className="text-primary underline" href="/blog/poland-trc-after-application-2027">TRC processing time guide</Link> and the <a className="text-primary underline" href="https://www.katowice.uw.gov.pl/usluga/cudzoziemcy/przyspieszenie-postepowania-ponaglenia-skargi">official guidance on delays</a>.</> },
  { q: 'Do I need to reapply through MOS if I applied before 27 April 2026?', a: <>Not simply because the new portal launched. The Office for Foreigners states that applications received before that date continue to be handled. Check the <a className="text-primary underline" href="https://www.gov.pl/web/udsc-en/mos-QA">official MOS questions and answers</a> and obtain individual advice before withdrawing or filing another application.</> },
  { q: 'What if I changed my employer or address while waiting?', a: <>Tell us as soon as possible. Changes can affect the evidence, communications and the applicable legal route. The appropriate notification depends on the facts and filing procedure. <a className="text-primary underline" href="https://www.gov.pl/web/udsc-en/mos-QA">Official MOS guidance on updates.</a></> },
  { q: 'Does a pending TRC let me work or travel?', a: <>Lawful stay, permission to work and the right to leave and re-enter Poland are separate questions. A pending application alone is not a travel document or automatic work permission. We recommend an individual review before changing employment or travelling.</> },
];

const structured = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Service', '@id': PAGE + '#service', name: title, description, serviceType: 'Pending temporary residence permit assistance', url: PAGE, provider: organizationReference, areaServed: { '@type': 'Country', name: 'Poland' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://foreigners.pl/' },
      { '@type': 'ListItem', position: 2, name: 'Immigration', item: 'https://foreigners.pl/services/immigration' },
      { '@type': 'ListItem', position: 3, name: 'TRC Assistance', item: 'https://foreigners.pl/services/immigration/trc' },
      { '@type': 'ListItem', position: 4, name: 'TRC Takeover', item: PAGE },
    ] },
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


export default function TrcTakeoverPage() {
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
      <main className="min-h-screen bg-[#f7f7f7]">
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12">
              <Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span>
              <Link href="/services/immigration" className="hover:text-primary">Immigration</Link><span aria-hidden="true">/</span>
              <Link href="/services/immigration/trc" className="hover:text-primary">TRC assistance</Link><span aria-hidden="true">/</span>
              <span aria-current="page" className="font-medium text-navy">TRC takeover</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary"><span className="h-2 w-2 rounded-full bg-primary" /> PENDING RESIDENCE APPLICATIONS</div>
                <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Still waiting for your <span className="text-primary">TRC?</span> Let's review your case.</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Already applied for a temporary residence card in Poland? Get practical support with a delayed application, missing documents or changing your representative.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a className={btn + ' bg-navy text-white hover:bg-navy-hover'} href={contact} target="_blank" rel="noopener noreferrer">Discuss my case on WhatsApp <Arrow /></a>
                  <a className={btn + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'} href="#support">Explore takeover support</a>
                </div>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-600">
                  <li className="flex items-center gap-2"><Check /> Support in English</li>
                  <li className="flex items-center gap-2"><Check /> Across Poland</li>
                  <li className="flex items-center gap-2"><Check /> Individual case assessment</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-navy p-5 text-white shadow-xl sm:p-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-red-200 uppercase">Find the right next step</p>
                <h2 className="mb-6 mt-2 font-display text-2xl leading-tight text-white sm:text-3xl">Which situation sounds like yours?</h2>
                <div className="space-y-3">
                  {situations.map(s => (
                    <a key={s.number} href={wa(s.message)} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-red-100">{s.number}</span>
                      <div className="min-w-0 flex-1"><p className="font-semibold text-white">{s.title}</p><p className="mt-1 text-sm leading-relaxed text-gray-200">{s.text}</p></div><Arrow />
                    </a>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-relaxed text-gray-300">Start with a brief description of your situation. No sensitive documents are necessary for the initial message.</p>
              </div>
            </div>
          </Container>
        </section>

        <section id="support" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading eyebrow="How we can help" description="We do not start from zero. Our first priority is to understand the application you have already submitted, then agree the support you need.">Practical support for your pending TRC.</Heading>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {support.map(s => <article key={s.number} className="flex flex-col rounded-2xl border border-gray-200 bg-[#fafafa] p-5 md:p-6"><span className="mb-5 text-sm font-semibold text-primary">{s.number}.</span><h3 className="font-display text-2xl leading-tight text-navy">{s.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{s.description}</p></article>)}
            </div>
            <div className="mt-7 rounded-2xl border border-red-200 bg-red-50/60 p-6">
              <h3 className="font-display text-2xl text-navy">Why is my TRC taking so long?</h3>
              <p className="mt-2 text-gray-700">A long wait may have several causes, including workload, outstanding verification or missing documentation. Article 100d of the Ukraine assistance act currently suspends specified residence-proceeding deadlines through 4 March 2027. Court decisions on delay remedies can differ; their usefulness depends on your individual case. A faster decision cannot be guaranteed.</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary"><Link href="/blog/poland-trc-after-application-2027" className="underline">Read our processing time guide</Link><a href="https://bip.brpo.gov.pl/pl/content/rpo-cudzoziemcy-postepowania-legalizacyjne-przewleklosc-mswia-odpowiedz" className="underline">Official Ombudsman guidance</a><a href="https://www.katowice.uw.gov.pl/usluga/cudzoziemcy/przyspieszenie-postepowania-ponaglenia-skargi" className="underline">Voivodeship guidance</a></div>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <Heading eyebrow="How takeover works">Four steps to a clearer plan.</Heading>
            <div className="grid gap-4 md:grid-cols-4">
              {steps.map((step,i) => <article key={step.title} className="rounded-2xl border border-gray-200 bg-white p-6"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-white">{i+1}</span><h3 className="font-display text-xl leading-tight text-navy">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{step.description}</p></article>)}
            </div>
          </Container>
        </section>

        <section className="bg-white py-14 md:py-20">
          <Container>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <Heading eyebrow="Before we speak" description="Gather what you have; do not worry if something is missing. We will explain the secure way to share documents.">What should you prepare?</Heading>
                <ul className="space-y-3 text-gray-700">
                  {['Application date and voivodeship office', 'Case reference number, if available', 'Proof of submission or receipt', 'Most recent office letters and deadlines', 'Information about changes to your address, employment or representative'].map(t => <li key={t} className="flex items-start gap-3"><Check /><span>{t}</span></li>)}
                </ul>
                <p className="mt-5 text-sm text-gray-600">Not applied yet? <Link href="/services/immigration/trc" className="font-semibold text-primary underline">Explore our first application and renewal support.</Link> For employment-based applications, see our <Link href="/services/immigration/trc-work-checklist" className="font-semibold text-primary underline">MOS document checklist.</Link></p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 md:p-8">
                <p className="mb-2 text-eyebrow font-semibold text-primary">Examples of next steps</p>
                <h2 className="font-display text-3xl text-navy">Different cases need different support.</h2>
                <div className="my-6 space-y-4 border-y border-gray-200 py-5 text-sm">
                  <div><p className="font-semibold text-navy">Waiting after submission</p><p className="mt-1 text-gray-600">Review the filing history and check for outstanding requirements before considering escalation.</p></div>
                  <div><p className="font-semibold text-navy">New employer or office letter</p><p className="mt-1 text-gray-600">Assess what has changed and which documents or responses may be required.</p></div>
                </div>
                <p className="mb-4 text-sm text-gray-600">We agree the scope and service fee with you before proceeding. These examples are illustrative, not guaranteed outcomes.</p>
                <a href={contact} target="_blank" rel="noopener noreferrer" className={btn + ' w-full bg-navy text-white hover:bg-navy-hover'}>Request a case assessment <Arrow /></a>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <Heading eyebrow="Frequently asked questions">Pending TRC: what to know.</Heading>
              <div className="space-y-3">
                {faq.map(item => <details key={item.q} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{item.q}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 transition-transform">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{item.a}</div></details>)}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-gray-500">General information as of December 2026. Eligibility, remedies, case timing and decisions depend on the applicable law, authority and individual circumstances. No guaranteed outcome or processing time.</p>
            </div>
          </Container>
        </section>

        <section className="bg-navy py-14 text-white md:py-16">
          <Container>
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div><p className="mb-2 text-eyebrow font-semibold text-red-200">Your trusted partner in Poland</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Let's understand your pending case.</h2><p className="mt-3 text-gray-200">Tell us when you applied and what has happened since. We'll discuss the next step with you.</p></div>
              <a href={contact} target="_blank" rel="noopener noreferrer" className={btn + ' shrink-0 bg-white text-navy hover:bg-red-50'}>Contact us on WhatsApp <Arrow /></a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
