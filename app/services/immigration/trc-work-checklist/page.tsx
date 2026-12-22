import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';

const PAGE = 'https://foreigners.pl/services/immigration/trc-work-checklist';
const title = 'Work-Based TRC in Poland: MOS Document Checklist';
const description = 'Prepare your temporary residence and work permit application in Poland: MOS filing checklist, employer Annex 1, passport, photo, government fees and next steps.';
const source = 'https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/documents/';
const mosGuide = 'https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system';
const employerGuide = 'https://mos.cudzoziemcy.gov.pl/en/question-and-answer-database/permits-residence-and-work/temporary-residence-and-work-permit';
const contact = 'https://wa.me/48736286264?text=' + encodeURIComponent('Hello Foreigners.pl, I am preparing a work-based TRC application through MOS and would like help checking my documents.');

export const metadata: Metadata = {
  title: title + ' | Foreigners.pl',
  description,
  alternates: { canonical: '/services/immigration/trc-work-checklist' },
  openGraph: { title, description, url: PAGE, type: 'article', siteName: 'Foreigners.pl', images: ['/branding/logo.png'] },
};

const filing = [
  { label: 'MOS account and electronic signature', detail: 'Set up your own account and make sure you can log in and sign electronically using an accepted signature method.' },
  { label: 'Completed residence application', detail: 'Choose the temporary residence and work permit route and enter accurate information in MOS.' },
  { label: 'Passport scan (PDF)', detail: 'Prepare a clear single PDF of every page of your valid travel document, including the cover.' },
  { label: 'Recent digital photo (JPG)', detail: 'Use a compliant colour photo from the last six months. Official minimum resolution: 684 × 883 px; maximum file size: 2.5 MB.' },
  { label: 'Employer’s electronically signed Annex 1', detail: 'Your employer completes and signs the electronic attachment through MOS before you can submit.' },
  { label: 'Government fee confirmations', detail: 'Prepare proof of the permit stamp duty and the residence card issuance fee.' },
];

const later = [
  { label: 'Employment evidence', detail: 'Current employment contract or other relevant documentation; a certificate from the most recent employer if you previously worked in Poland.' },
  { label: 'Health insurance evidence', detail: 'Where required to establish coverage, especially if working under a specific-task contract.' },
  { label: 'Qualifications for regulated professions', detail: 'Appropriate certificates or evidence of the required professional qualifications when applicable.' },
  { label: 'Representation documents', detail: 'If appointing a representative, prepare the power of attorney and applicable proof of payment.' },
  { label: 'Other documents requested by the office', detail: 'The exact evidence depends on your case. Keep originals or certified copies and follow instructions and deadlines.' },
];

const steps = [
  { title: 'Check eligibility and timing', text: 'Confirm the permit route and the end of your legal stay. Start before the last day so your employer has time to respond.' },
  { title: 'Request Annex 1', text: 'Enter the employer’s email in MOS. The authorised employer representative completes and signs the digital attachment.' },
  { title: 'Sign and send', text: 'Once Annex 1 is returned, complete your application, attach the required files and personally sign and submit through MOS.' },
  { title: 'Save the receipt and attend', text: 'Save the UPO confirmation. Follow the office summons for fingerprints, signature specimen, passport and any additional documents.' },
];

const faqs = [
  { q: 'Is this checklist for every TRC?', a: <>No. This guide covers the ordinary temporary residence and work permit for employees (the single permit). EU Blue Cards, business, family, study and other residence categories may have different requirements. <Link className="text-primary underline" href="/services/immigration/trc">Explore other TRC support.</Link></> },
  { q: 'Do I need a completed Annex 1 before submitting?', a: <>Yes, for this route the employer must complete and digitally sign the attachment in MOS before you can sign and send your application. Read the <a className="text-primary underline" href={employerGuide}>official employer Annex 1 guidance</a>.</> },
  { q: 'Do I need to upload every supporting document at the start?', a: <>Not all evidence is compulsory at online filing. Prepare the mandatory attachments now and be ready to provide any further documents the authority requests. Follow the specific deadline and delivery instructions in the summons. See the <a className="text-primary underline" href={source}>official document list</a>.</> },
  { q: 'Can Foreigners.pl sign and submit MOS for me?', a: <>We can help you prepare and understand the process, but an adult applicant normally signs and submits their own application. Never give anyone your login.gov.pl credentials. See the <a className="text-primary underline" href="https://mos.cudzoziemcy.gov.pl/en/how-to-get-started/">official MOS instructions</a>.</> },
  { q: 'Does receiving the UPO mean my residence permit was approved?', a: <>No. The UPO records receipt of your application; it is not a positive permit decision. After verification, the office may issue a filing certificate. Existing legal-stay and work conditions must be assessed separately. <a className="text-primary underline" href={mosGuide}>Read the official MOS explanation.</a></> },
  { q: 'What if I already submitted my application?', a: <>If your application was received before the new MOS launch on 27 April 2026, the case ordinarily continues under its existing procedure. Do not withdraw or reapply solely because MOS launched. <Link className="text-primary underline" href="/services/immigration/trc-takeover">Get help with a pending case.</Link></> },
];

const structured = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Article', '@id': PAGE + '#article', headline: title, description, mainEntityOfPage: PAGE, author: { '@type': 'Organization', name: 'Foreigners.pl', url: 'https://foreigners.pl/' }, publisher: { '@type': 'Organization', name: 'Foreigners.pl', url: 'https://foreigners.pl/' }, inLanguage: 'en' },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://foreigners.pl/' },
      { '@type': 'ListItem', position: 2, name: 'Immigration', item: 'https://foreigners.pl/services/immigration' },
      { '@type': 'ListItem', position: 3, name: 'TRC Assistance', item: 'https://foreigners.pl/services/immigration/trc' },
      { '@type': 'ListItem', position: 4, name: 'Work-based TRC checklist', item: PAGE },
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


function Checklist({ items }: { items: { label: string; detail: string }[] }) {
  return <ul className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
    {items.map(item => <li key={item.label} className="p-5 sm:p-6"><label className="flex cursor-pointer items-start gap-4"><input type="checkbox" className="peer mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#AB1604]" /><span className="min-w-0"><span className="block font-semibold text-navy">{item.label}</span><span className="mt-1 block text-sm leading-relaxed text-gray-600">{item.detail}</span></span></label></li>)}
  </ul>;
}

export default function WorkTrcChecklistPage() {
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
      <main className="min-h-screen bg-[#f7f7f7]">
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12">
              <Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span><Link href="/services/immigration" className="hover:text-primary">Immigration</Link><span aria-hidden="true">/</span><Link href="/services/immigration/trc" className="hover:text-primary">TRC assistance</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-navy">Work checklist</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary"><span className="h-2 w-2 rounded-full bg-primary" /> WORK IN POLAND · MOS GUIDE</div>
                <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Work-based TRC: your <span className="text-primary">document checklist.</span></h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Preparing a Polish temporary residence and work permit? Know what you need before online filing, what your employer must provide and what comes afterward.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a className={btn + ' bg-navy text-white hover:bg-navy-hover'} href="#filing">Start the checklist <Arrow /></a><a className={btn + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'} href={contact} target="_blank" rel="noopener noreferrer">Get document help on WhatsApp</a></div>
                <p className="mt-6 text-sm text-gray-600">Official guidance checked December 2026 · For ordinary temporary residence and work permits, not every residence category.</p>
              </div>
              <div className="rounded-3xl bg-navy p-6 text-white shadow-xl sm:p-8">
                <p className="text-xs font-semibold tracking-[0.16em] text-red-200 uppercase">At a glance</p>
                <h2 className="mt-2 font-display text-3xl leading-tight text-white">Three phases to prepare for.</h2>
                <div className="mt-6 space-y-3">
                  {[{ number: '01', label: 'Before filing', detail: 'Personal information, passport, photo and payments.', href: '#filing' },{ number: '02', label: 'Employer action', detail: 'Digitally completed and signed Annex 1.', href: '#employer' },{ number: '03', label: 'After sending', detail: 'Save your receipt; attend the office and submit requested evidence.', href: '#after' }].map(s => <a key={s.number} href={s.href} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 hover:bg-white/20 focus-visible:outline-white"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-red-100">{s.number}</span><div className="min-w-0 flex-1"><p className="font-semibold text-white">{s.label}</p><p className="mt-1 text-sm text-gray-200">{s.detail}</p></div><Arrow /></a>)}
                </div>
                <p className="mt-5 text-xs text-gray-300">Official online filing for this permit began on 27 April 2026.</p>
              </div>
            </div>
          </Container>
        </section>

        <section id="filing" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading eyebrow="01 · What to prepare for MOS" description="Tick off the items you have ready. The checkmarks stay on this page only and are not sent to Foreigners.pl.">Mandatory filing checklist.</Heading>
            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
              <Checklist items={filing} />
              <div className="space-y-5">
                <article className="rounded-2xl border border-gray-200 bg-[#faf9f7] p-6">
                  <h3 className="font-display text-2xl text-navy">Government fees</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">For the ordinary employee single-permit route, standard charges as listed by MOS:</p>
                  <dl className="my-5 space-y-3 border-y border-gray-200 py-4"><div className="flex justify-between gap-3 text-sm"><dt>Permit stamp duty</dt><dd className="font-semibold text-navy">440 PLN</dd></div><div className="flex justify-between gap-3 text-sm"><dt>Residence card fee</dt><dd className="font-semibold text-navy">100 PLN</dd></div></dl>
                  <p className="text-xs leading-relaxed text-gray-600">These are government fees, not Foreigners.pl service prices. Check the applicable fee, exemptions and payment instructions with your office. <a href={source} className="font-semibold text-primary underline">Official list and fees.</a></p>
                </article>
                <article className="rounded-2xl border border-red-200 bg-red-50/60 p-6"><h3 className="font-display text-2xl text-navy">Don't wait until the last day.</h3><p className="mt-2 text-sm leading-relaxed text-gray-700">Submit during your legal stay in Poland. Employer signature delays, incomplete attachments or login issues can prevent filing. Start early and check whether your current status allows this application.</p><a href={mosGuide} className="mt-4 inline-block text-sm font-semibold text-primary underline">Official MOS instructions</a></article>
              </div>
            </div>
            <p className="mt-5 text-sm text-gray-600">Special cases, exceptions and document requirements may vary. See the <a href={source} className="font-semibold text-primary underline">official MOS document requirements</a>.</p>
          </Container>
        </section>

        <section id="employer" className="scroll-mt-24 py-14 md:py-20">
          <Container>
            <Heading eyebrow="02 · Employer responsibilities" description="Annex 1 is completed by the employer, not an attachment that you can simply sign yourself.">How the Annex 1 process works.</Heading>
            <div className="grid gap-4 md:grid-cols-3">
              {[{ title:'Enter the email',text:'Add the employer’s correct email address in the online application and send the attachment request.' },{ title:'Employer completes and signs',text:'The employer’s authorised representative completes the details and signs electronically in MOS.' },{ title:'Review and submit',text:'When the annex is returned, check consistency with your employment documents and finish signing and sending your application.' }].map((s,i) => <article key={s.title} className="rounded-2xl border border-gray-200 bg-white p-6"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-white">{i+1}</span><h3 className="font-display text-xl text-navy">{s.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{s.text}</p></article>)}
            </div>
            <p className="mt-5 text-sm text-gray-600">Check the employer’s position, conditions and information before sending. <a className="font-semibold text-primary underline" href={employerGuide}>Official employer guidance.</a></p>
          </Container>
        </section>

        <section id="after" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading eyebrow="03 · After filing" description="Save the official receipt (UPO). The office may request original documents, fingerprints and more evidence.">Prepare for the next stage.</Heading>
            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
              <Checklist items={later} />
              <article className="rounded-2xl bg-navy p-6 text-white sm:p-8"><h3 className="font-display text-3xl text-white">Keep your application moving.</h3><p className="mt-3 leading-relaxed text-gray-200">Watch for the official summons and attend your appointment as instructed. Bring your original passport and any requested evidence. The receipt is not a permit decision, and lawful stay, work rights and travel rights require separate assessment.</p><p className="mt-4 text-sm text-gray-300">Already waiting for a decision? We can review your pending case.</p><Link href="/services/immigration/trc-takeover" className={btn + ' mt-6 w-full bg-white text-navy hover:bg-red-50'}>Explore takeover assistance <Arrow /></Link></article>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <Heading eyebrow="Your application roadmap">From preparation to submission.</Heading>
            <div className="grid gap-4 md:grid-cols-4">{steps.map((s,i) => <article key={s.title} className="rounded-2xl border border-gray-200 bg-white p-6"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-white">{i+1}</span><h3 className="font-display text-xl text-navy">{s.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{s.text}</p></article>)}</div>
          </Container>
        </section>

        <section className="bg-white py-14 md:py-20">
          <Container>
            <div className="mx-auto max-w-4xl"><Heading eyebrow="Frequently asked questions">Work-based TRC and MOS.</Heading><div className="space-y-3">{faqs.map(item => <details key={item.q} className="group rounded-xl border border-gray-200 bg-[#fafafa] px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{item.q}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 transition-transform">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{item.a}</div></details>)}</div>
              <div className="mt-8 rounded-2xl border border-gray-200 bg-[#fafafa] p-5 text-sm text-gray-600"><p className="font-semibold text-navy">Official resources</p><ul className="mt-3 list-disc space-y-2 pl-5"><li><a href={source} className="text-primary underline">MOS single-permit documents</a></li><li><a href={mosGuide} className="text-primary underline">Office for Foreigners: MOS overview</a></li><li><a href={employerGuide} className="text-primary underline">MOS temporary residence and work FAQ</a></li></ul><p className="mt-4">This guide is general information based on official sources checked in December 2026. It is not an individual legal assessment or guarantee of eligibility or a decision date.</p></div>
            </div>
          </Container>
        </section>

        <section className="bg-navy py-14 text-white md:py-16"><Container><div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center"><div><p className="mb-2 text-eyebrow font-semibold text-red-200">Your trusted partner in Poland</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Need help preparing your file?</h2><p className="mt-3 text-gray-200">Tell us about your work and residence situation. We'll discuss your documents and service options.</p></div><a href={contact} target="_blank" rel="noopener noreferrer" className={btn + ' shrink-0 bg-white text-navy hover:bg-red-50'}>Contact us on WhatsApp <Arrow /></a></div></Container></section>
      </main>
      <Footer />
    </>
  );
}
