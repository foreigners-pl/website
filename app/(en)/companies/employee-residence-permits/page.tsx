import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import CompanyEnquiryForm from '@/components/ui/CompanyEnquiryForm';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';

const path = '/companies/employee-residence-permits';
const pageUrl = SITE + path;
const title = 'Employee Residence Permit (TRC) Assistance for Employers in Poland';
const description = 'Support HR teams with Polish employee residence cards (TRC), temporary residence and work permits, MOS, employer Annex 1, renewals and pending cases. Request a company quote.';
export const metadata: Metadata = {
  title: title + ' | Foreigners.pl', description,
  alternates: { canonical: path, languages: { en: path, pl: '/pl/dla-firm/karty-pobytu-pracownikow', 'x-default': path } },
  openGraph: { title, description, url: pageUrl, siteName: 'Foreigners.pl', type: 'website', images: ['/branding/logo.png'] },
};

const official = {
  mos: 'https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system',
  single: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/',
  annex: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/documents/',
  amendment: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/permit-amendment/',
  employment: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/principles-general/',
};

const situations = [
  { title: 'Employees applying for their first TRC', description: 'A foreign employee plans to remain in Poland for work and needs support organising the residence application and employer evidence.' },
  { title: 'Renewals and changed employment', description: 'An employee’s permit is approaching expiry or the employer, role or employment terms have changed. We help assess the appropriate next steps.' },
  { title: 'Employees with pending cases', description: 'An application is already underway and your HR team needs clarity about document requests, status or their employment responsibilities.' },
];

const help = [
  { title: 'Residence route assessment', description: 'Review current documents, purpose of stay and the proposed employment to identify whether a temporary residence and work permit or another residence route may be appropriate.' },
  { title: 'Employer Annex 1', description: 'Help the employer prepare the relevant employment information and supporting evidence for Annex 1 in MOS. The authorised employer representative must complete and sign it.' },
  { title: 'Employee application preparation', description: 'Guide the employee through the required documentation and applicable MOS process. The applicant personally signs and submits their residence application.' },
  { title: 'Pending cases and renewals', description: 'Review renewal needs, changes in circumstances or pending requests and agree on support with correspondence, documents and next steps.' },
];

const steps = [
  { title: 'Share the workforce needs', text: 'Tell us how many employees need residence support, your company location and the case stage or approaching expiry dates.' },
  { title: 'Assess the individual cases', text: 'We discuss the applicable residence pathway and agree on the scope, responsibilities and service quote.' },
  { title: 'Coordinate employer and employee documents', text: 'Your HR team provides accurate employment details and the authorised signatory completes Annex 1; the employee prepares personal documents and follows the filing steps.' },
  { title: 'Support the agreed follow-up', text: 'We assist with preparation and relevant correspondence or renewals according to the agreed scope. The authority determines the application outcome and timing.' },
];

const faq = [
  { question: 'Can an employer apply for a TRC on behalf of a foreign employee?', answer: <>The foreign national is the applicant for their own temporary residence and work permit. The employer supplies and digitally signs the required employer attachment (Annex 1), while the employee completes, personally signs and submits the application via MOS. We help coordinate both sides. See the <a className="font-medium text-primary underline" href={official.mos}>official MOS procedure</a>.</> },
  { question: 'What is Annex 1 and what does HR need to provide?', answer: <>Annex 1 provides required information about the proposed employment, including relevant conditions of work and pay. An authorised representative of the employer completes and signs it electronically using an accepted signature method. We can help prepare the information; the employer remains responsible for its accuracy. <a className="font-medium text-primary underline" href={official.annex}>Official document requirements.</a></> },
  { question: 'Can employees file residence applications online?', answer: <>Since 27 April 2026, most new temporary, permanent and EU long-term residence applications use the MOS portal. Certain exceptions remain. For a temporary residence and work permit, the employee generally files from their own MOS account while lawfully in Poland, after the employer completes Annex 1. See the <a className="font-medium text-primary underline" href={official.mos}>Office for Foreigners guidance</a>.</> },
  { question: 'Does a pending TRC application automatically let the employee keep working?', answer: <>No. A pending residence application and permission to work are separate matters. Continuation of employment may be possible in certain circumstances, but the individual basis for lawful stay and work must be checked. <a className="font-medium text-primary underline" href={official.employment}>Official employment principles.</a></> },
  { question: 'What happens if an employee changes their employer or working conditions?', answer: <>A temporary residence and work permit can specify employment conditions. Changes may require an amendment, notification or a new procedure, subject to exceptions. Review the change before it takes effect. See the <a className="font-medium text-primary underline" href={official.amendment}>official permit amendment guidance</a>.</> },
  { question: 'Can you help with a residence permit case that has already been submitted?', answer: <>Yes, we can assess the existing file and discuss the agreed support for pending requests, missing documents or takeover assistance. We do not guarantee any particular action will result in an earlier decision. See our <Link className="font-medium text-primary underline" href="/services/immigration/trc-takeover">pending-case and takeover support</Link>.</> },
  { question: 'How does an employee residence permit differ from a separate work permit?', answer: <>A temporary residence and work permit combines residence and employment authorisation for the eligible employee under applicable conditions. A separate employer work permit covers specified work but does not by itself establish lawful stay. See our <Link className="font-medium text-primary underline" href="/companies/work-permits">work permit assistance for employers</Link>.</> },
  { question: 'Can FPL handle several employees, and how are fees agreed?', answer: <>We can discuss individual cases or regular cooperation for multiple employees. Fees depend on agreed services and case complexity; government charges and additional services are separate. The authorities determine processing times and decisions.</> },
];

const structured = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Service', '@id': pageUrl + '#service', name: title, description, serviceType: 'Employee temporary residence and work permit assistance', url: pageUrl, provider: organizationReference, areaServed: { '@type': 'Country', name: 'Poland' }, audience: { '@type': 'BusinessAudience', audienceType: 'Employers and HR teams' } },
  breadcrumbs([{ name: 'Home', item: SITE + '/' }, { name: 'For Companies', item: SITE + '/companies' }, { name: 'Employee Residence Permits', item: pageUrl }]),
] };
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary';
function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="mb-8 max-w-3xl"><p className="mb-3 text-eyebrow font-semibold text-primary">{label}</p><h2 className="font-display text-3xl leading-tight text-navy md:text-5xl">{title}</h2>{description && <p className="mt-4 text-lg leading-relaxed text-gray-600">{description}</p>}</div>;
}

export default function EmployeeResidencePermitsPage() {
  return (
    <>
      <Navbar />
      <nav aria-label="Language selection" className="mx-auto max-w-7xl px-4 py-3 text-center"><Link href="/pl/dla-firm/karty-pobytu-pracownikow" hrefLang="pl" lang="pl" className="text-sm font-semibold text-primary underline">Czytaj po polsku →</Link></nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <main className="min-h-screen bg-[#f7f7f7]">
        <section className="bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12">
              <Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span><Link href="/companies" className="hover:text-primary">For Companies</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-navy">Employee residence permit assistance</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <p className="mb-5 inline-flex rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">FOR EMPLOYERS &amp; HR TEAMS</p>
                <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Employee residence permit <span className="text-primary">(TRC)</span> assistance in Poland.</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Foreigners.pl helps employers and HR teams coordinate temporary residence and work permits for foreign employees in Poland: employer documents, MOS applications, renewals and ongoing residence cases.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="#company-enquiry" className={button + ' bg-navy text-white hover:bg-navy-hover'}>Request a company quote <span aria-hidden="true">→</span></a>
                  <a href="#support" className={button + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'}>Explore employee TRC support</a>
                </div>
                <p className="mt-6 text-sm font-medium text-gray-600">Support across Poland · Individual cases or recurring cooperation</p>
              </div>
              <div className="rounded-3xl bg-navy p-5 text-white shadow-xl sm:p-8">
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-red-200 uppercase">For your business</p>
                <h2 className="font-display text-2xl leading-tight text-white sm:text-3xl">Which situation describes your company?</h2>
                <div className="mt-6 space-y-3">
                  {situations.map((s,i) => <div key={s.title} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 sm:gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-red-100">0{i+1}</span><div><h3 className="font-semibold text-white">{s.title}</h3><p className="mt-1 text-sm leading-relaxed text-gray-200">{s.description}</p></div></div>)}
                </div>
                <a href="#company-enquiry" className={button + ' mt-5 w-full bg-white text-navy hover:bg-red-50'}>Discuss your employees’ residence needs <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section id="support" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading label="Our employer services" title="Support with residence applications and employer documents." description="Your HR team and employee have different responsibilities. We organise the agreed application support, help identify missing documents and clarify the next steps." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {help.map((item,i) => <article key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafafa] p-5 md:p-6"><p className="mb-5 text-sm font-semibold text-primary">0{i+1}.</p><h3 className="font-display text-2xl leading-tight text-navy">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p></article>)}
            </div>
            <div className="mt-7 rounded-2xl border border-red-200 bg-red-50/60 p-5 text-gray-700">
              <p className="font-semibold text-navy">MOS and employer Annex 1</p>
              <p className="mt-2 text-sm leading-relaxed">Most new residence applications have used MOS since 27 April 2026. For the temporary residence and work permit route, the employer must complete and electronically sign Annex 1; the employee personally signs and files the application. We help prepare documents without requesting anyone’s login credentials. Read <a href={official.mos} className="font-semibold text-primary underline">official MOS guidance</a> and <a href={official.annex} className="font-semibold text-primary underline">Annex 1 requirements</a>.</p>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <Heading label="How it works" title="A practical workflow for your HR team." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step,i) => <article key={step.title} className="rounded-2xl border border-gray-200 bg-white p-6"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-semibold text-white">{i+1}</span><h3 className="font-display text-xl leading-tight text-navy">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{step.text}</p></article>)}
            </div>
          </Container>
        </section>

        <section className="bg-white py-14 md:py-20">
          <Container>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <Heading label="What to prepare" title="What HR should prepare." description="Exact documents depend on the employee’s permit route. These are common starting points for HR, not a complete legal checklist." />
                <ul className="space-y-3 text-gray-700">
                  {['Company name, registration details and authorised representative','Accurate employment conditions: job, working hours, pay and contract details','Digitally completed and signed employer Annex 1 where required','Employee’s existing residence or work status and any upcoming expiry','Other agreed supporting documents, shared securely only when needed'].map(t => <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className="font-bold text-primary">✓</span><span>{t}</span></li>)}
                </ul>
                <p className="mt-5 text-sm text-gray-600">Use our <Link href="/services/immigration/trc-work-checklist" className="font-semibold text-primary underline">work-based MOS checklist</Link> and the <a href={official.single} className="font-semibold text-primary underline">official single permit guidance</a>.</p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 md:p-8">
                <p className="mb-2 text-eyebrow font-semibold text-primary">Company pricing</p>
                <h2 className="font-display text-3xl text-navy">An agreed scope before you pay.</h2>
                <p className="mt-4 leading-relaxed text-gray-600">We quote the agreed residence-permit support according to the number of employees, case stage and assistance required. Government fees, translations and any additional services are separate.</p>
                <div className="my-6 space-y-3 border-y border-gray-200 py-5 text-sm"><div className="flex justify-between gap-4"><span className="text-gray-600">Individual employer case</span><span className="font-semibold text-navy text-right">Request a quote</span></div><div className="flex justify-between gap-4"><span className="text-gray-600">Multiple employees</span><span className="font-semibold text-navy text-right">Tailored proposal</span></div></div>
                <a href="#company-enquiry" className={button + ' w-full bg-navy text-white hover:bg-navy-hover'}>Request your employee TRC quote <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <Heading label="Employer questions" title="Employee residence permit FAQs for HR." />
              <div className="space-y-3">
                {faq.map(item => <details key={item.question} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{item.question}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 motion-safe:transition-transform">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{item.answer}</div></details>)}
              </div>
              <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-display text-xl text-navy">Related guidance and services</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="/companies" className="text-primary font-semibold underline">Immigration services for employers in Poland</Link></li>
                  <li><Link href="/companies/work-permits" className="text-primary font-semibold underline">Work permit support for employers</Link></li>
                  <li><Link href="/blog/poland-trc-after-application-2027" className="text-primary font-semibold underline">2027 guide: what happens after a TRC application?</Link></li>
                  <li><Link href="/services/immigration/trc-work-checklist" className="text-primary font-semibold underline">Work-based TRC document checklist</Link></li>
                <li><Link href="/companies/visa-support" className="text-primary font-semibold underline">Employment visa support</Link></li>
                  <li><Link href="/companies/immigration-compliance" className="text-primary font-semibold underline">Immigration compliance support for employers</Link></li>
                <li><Link href="/blog/work-permit-vs-trc-poland-employer-guide-2027" className="text-primary font-semibold underline">Work permit vs. TRC</Link></li>
                  <li><Link href="/blog/foreign-employee-job-changes-poland-2027" className="text-primary font-semibold underline">Changes to jobs and contracts</Link></li>
                  <li><Link href="/blog/foreign-employee-permit-renewal-calendar-hr-2027" className="text-primary font-semibold underline">HR renewal calendar</Link></li>
                </ul>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-gray-500">General information checked against official sources in December 2026. Individual requirements depend on the circumstances; authorities determine eligibility and timing. We do not provide candidates or guarantee jobs or approvals.</p>
            </div>
          </Container>
        </section>

        <section id="company-enquiry" className="scroll-mt-24 bg-gradient-to-br from-primary to-red-700 py-14 text-white md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div><p className="mb-3 text-eyebrow font-semibold text-red-100">For employers</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Let’s discuss residence support for your employees.</h2><p className="mt-4 text-lg leading-relaxed text-white/90">Tell us your company location, number of employees and whether this is a first application, renewal or pending case. We will discuss the appropriate support and quote.</p></div>
              <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto"><CompanyEnquiryForm initialAssistance="Employee residence card (TRC)" /></div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
