import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import type { Location } from './local-content';
import { organizationReference } from '@/lib/structured-data';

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


const services = [
  { title: 'First application or renewal', text: 'Assess the appropriate residence route and prepare the required documents.', href: '/services/immigration/trc', link: 'Explore TRC assistance' },
  { title: 'Pending or delayed case', text: 'Review a previously submitted file, office correspondence and possible next steps.', href: '/services/immigration/trc-takeover', link: 'Explore case takeover' },
  { title: 'Work-based TRC', text: 'Understand MOS filing, employer Annex 1 and employment-related evidence.', href: '/services/immigration/trc-work-checklist', link: 'Use the document checklist' },
];

export default function LocalTrcPage({ location: l }: { location: Location }) {
  const page = 'https://foreigners.pl' + l.route;
  const whatsapp = 'https://wa.me/48736286264?text=' + encodeURIComponent('Hello Foreigners.pl, I would like to discuss my TRC case and arrange an appointment in ' + l.city + '.');
  const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.address);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': page + '#service', name: 'TRC assistance in ' + l.city, description: l.description, url: page, provider: organizationReference, areaServed: { '@type': 'City', name: l.city } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://foreigners.pl/' },
        { '@type': 'ListItem', position: 2, name: 'Immigration', item: 'https://foreigners.pl/services/immigration' },
        { '@type': 'ListItem', position: 3, name: 'TRC Assistance', item: 'https://foreigners.pl/services/immigration/trc' },
        { '@type': 'ListItem', position: 4, name: l.city, item: page },
      ] },
    ],
  };
  return <>
    <Navbar />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <main className="min-h-screen bg-[#f7f7f7]">
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12"><Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span><Link href="/services/immigration" className="hover:text-primary">Immigration</Link><span aria-hidden="true">/</span><Link href="/services/immigration/trc" className="hover:text-primary">TRC assistance</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-navy">{l.city}</span></nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary"><span className="h-2 w-2 rounded-full bg-primary" /> LOCAL RESIDENCE PERMIT SUPPORT</div>
              <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Temporary Residence Card <span className="text-primary">(TRC)</span> assistance in {l.city}.</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">{l.intro}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a className={btn + ' bg-navy text-white hover:bg-navy-hover'} href={whatsapp} target="_blank" rel="noopener noreferrer">Request an appointment <Arrow /></a><a className={btn + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'} href="#local-guide">Explore local guidance</a></div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-600"><li className="flex items-center gap-2"><Check /> Support in English</li><li className="flex items-center gap-2"><Check /> By appointment</li><li className="flex items-center gap-2"><Check /> Remote support available</li></ul>
            </div>
            <aside className="rounded-3xl bg-navy p-6 text-white shadow-xl sm:p-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-red-200 uppercase">Meet Foreigners.pl</p>
              <h2 className="mt-2 font-display text-3xl text-white">Our {l.city} office.</h2>
              <div className="mt-6 space-y-4 rounded-2xl border border-white/15 bg-white/10 p-5">
                <div><p className="text-xs uppercase tracking-wide text-red-100">Address</p><address className="mt-2 text-lg font-semibold not-italic leading-snug">{l.address}</address></div>
                <div><p className="text-xs uppercase tracking-wide text-red-100">Contact</p><a href={whatsapp} className="mt-2 block text-white underline" target="_blank" rel="noopener noreferrer">+48 736 286 264 (WhatsApp)</a><a href="mailto:connect@foreigners.pl" className="mt-1 block break-all text-white underline">connect@foreigners.pl</a></div>
                <div className="border-t border-white/15 pt-4"><p className="font-semibold">Visits by confirmed appointment only</p><p className="mt-1 text-sm leading-relaxed text-gray-200">Please contact us before travelling. We are a private assistance provider, not the government office.</p></div>
              </div>
              <a href={directions} target="_blank" rel="noopener noreferrer" className={btn + ' mt-5 w-full bg-white text-navy hover:bg-red-50'}>Open address in Google Maps <Arrow /></a>
            </aside>
          </div>
        </Container>
      </section>
      <section className="bg-white py-14 md:py-20">
        <Container><Heading eyebrow="Our services" description={'Whether you are applying for the first time or already have a case in ' + l.region + ', start with the support that fits your situation.'}>How we can help you.</Heading>
          <div className="grid gap-4 md:grid-cols-3">{services.map(s => <article key={s.href} className="flex flex-col rounded-2xl border border-gray-200 bg-[#fafafa] p-6"><h3 className="font-display text-2xl text-navy">{s.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{s.text}</p><Link href={s.href} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline">{s.link} <Arrow /></Link></article>)}</div>
        </Container>
      </section>
      <section id="local-guide" className="scroll-mt-24 py-14 md:py-20">
        <Container><Heading eyebrow={'Local guidance · ' + l.region}>{l.localHeading}</Heading>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8"><p className="mb-3 font-semibold text-primary">Which authority handles the case?</p><h3 className="font-display text-2xl text-navy">{l.authority}</h3><p className="mt-4 leading-relaxed text-gray-600">{l.localText}</p><p className="mt-4 text-sm text-gray-600">Read our <Link href="/services/immigration/trc-work-checklist" className="font-semibold text-primary underline">work-based MOS checklist</Link> or <Link href="/blog/poland-trc-after-application-2027" className="font-semibold text-primary underline">current TRC timing and next-steps guide</Link> before preparing your file. Eligibility and the outcome depend on the individual circumstances.</p></div>
            <div className="space-y-3">{l.resources.map(r => <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 hover:border-primary"><div className="min-w-0 flex-1"><h3 className="font-semibold text-navy">{r.title}</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">{r.text}</p></div><span className="text-primary"><Arrow /></span></a>)}</div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-14 md:py-20"><Container><div className="grid gap-8 lg:grid-cols-2 lg:gap-12"><div><Heading eyebrow="Before your appointment">Bring the right information.</Heading><ul className="space-y-3 text-gray-700">{['Your current residence status and when it expires','Your reason for staying in Poland','Employer or other relevant details','Application number and recent official letters, if already applied'].map(t => <li key={t} className="flex items-start gap-3"><Check /><span>{t}</span></li>)}</ul><p className="mt-5 text-sm text-gray-600">Contact us for guidance on safely providing specific documents. We agree assistance scope and a quote before you decide.</p></div><div><Heading eyebrow="Local FAQs">{l.city}: common questions.</Heading><div className="space-y-3">{l.questions.map(q => <details key={q.q} className="group rounded-xl border border-gray-200 bg-[#fafafa] px-5 py-4"><summary className="flex list-none cursor-pointer items-center justify-between gap-3 font-semibold text-navy [&::-webkit-details-marker]:hidden">{q.q}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45">+</span></summary><p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-relaxed text-gray-600">{q.a}</p></details>)}</div><p className="mt-5 text-sm text-gray-600">Not based here? <Link href={l.other.route} className="font-semibold text-primary underline">See our {l.other.city} office</Link> or arrange remote support from anywhere in Poland.</p></div></div><p className="mt-8 text-xs text-gray-500">Regional official sources checked in December 2026. General information, not an individual legal assessment. We cannot guarantee a decision or processing time.</p></Container></section>
      <section className="bg-navy py-14 text-white md:py-16"><Container><div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center"><div><p className="mb-2 text-eyebrow font-semibold text-red-200">Your trusted partner in Poland</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Let's talk about your TRC in {l.city}.</h2><p className="mt-3 text-gray-200">Request an appointment or start online with our team.</p></div><a href={whatsapp} target="_blank" rel="noopener noreferrer" className={btn + ' shrink-0 bg-white text-navy hover:bg-red-50'}>Contact us on WhatsApp <Arrow /></a></div></Container></section>
    </main>
    <Footer />
  </>;
}
