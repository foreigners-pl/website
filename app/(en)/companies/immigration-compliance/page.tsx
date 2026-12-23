import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import CompanyEnquiryForm from '@/components/ui/CompanyEnquiryForm';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';

const path = '/companies/immigration-compliance';
const pageUrl = SITE + path;
const title = "Immigration Compliance Support for Employers in Poland";
const description = "Support Polish HR teams with foreign employee document checks, lawful work and stay, renewal planning and changing employment conditions. Request an employer consultation.";
export const metadata: Metadata = {title: title + ' | Foreigners.pl', description, alternates: {canonical: path, languages: { en: path, pl: '/pl/dla-firm/legalnosc-zatrudnienia', 'x-default': path }}, openGraph: {title, description, url: pageUrl, siteName: 'Foreigners.pl', type: 'website', images: ['/branding/logo.png']}};
const official = {
  "business": "https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/principles-general/introduction/",
  "employment": "https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/principles-general/",
  "work": "https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/",
  "amendment": "https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/permit-amendment/",
  "exempt": "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/performing-work-without-a-work-permit/"
};
const situations = [
  {
    "title": "Onboarding foreign employees",
    "description": "Your company has selected employees and needs to check their stay and work documents before employment begins."
  },
  {
    "title": "Managing renewals and employment changes",
    "description": "Your HR team needs to plan ahead for expiring documents, new roles, changed conditions or changes of employer."
  },
  {
    "title": "Recurring immigration questions",
    "description": "You employ several foreign nationals and want a reliable point of contact for agreed documentation and immigration support."
  }
];
const help = [
  {
    "title": "Right-to-work document review",
    "description": "Help assess the employee’s residence status, applicable work authorisation or exemption and the intended employment conditions."
  },
  {
    "title": "Onboarding and employer evidence",
    "description": "Help identify relevant paperwork and document gaps before work begins, and clarify what the employer must retain or prepare."
  },
  {
    "title": "Renewal and change planning",
    "description": "Review approaching expiry dates and changes to employment circumstances, and identify which procedures or notifications may be relevant."
  },
  {
    "title": "Ongoing HR support",
    "description": "Agree a recurring support scope for immigration questions, employee residence cases and work permit documentation."
  }
];
const steps = [
  {
    "title": "Share your current workforce situation",
    "text": "Tell us your company location, number of foreign employees and the main issues your HR team wants to address."
  },
  {
    "title": "Agree a review scope",
    "text": "We discuss the relevant cases and documents, responsibilities and the proposed cooperation terms."
  },
  {
    "title": "Review immigration documentation",
    "text": "Provide relevant information through an agreed secure process. We identify issues and explain appropriate next steps."
  },
  {
    "title": "Plan follow-up actions",
    "text": "We agree on preparation, renewals or further assistance as needed. Your company remains responsible for complying with applicable employer obligations."
  }
];
const faq = [
{question: "What should HR check before a foreign employee begins work?", answer: <>Check the employee’s lawful stay, whether that basis permits employment, and the required work authorisation or exemption. Employment terms must also comply with applicable requirements. <a className="font-medium text-primary underline" href={official.business}>Official business portal guidance.</a></>},
{question: "Does every foreign employee need a work permit?", answer: <>No. Some foreign nationals have unrestricted labour market access or another applicable exemption. Check the person’s individual status rather than assuming everyone follows the same procedure. <a className="font-medium text-primary underline" href={official.exempt}>Official exemptions guidance.</a></>},
{question: "What if an employee’s residence card or visa expires soon?", answer: <>Review applicable renewal options and the individual’s current permission to work in advance. A pending residence application does not automatically establish permission to work. <Link className="font-medium text-primary underline" href="/companies/employee-residence-permits">Explore immigration compliance support.</Link></>},
{question: "What if the employee changes roles, pay or work conditions?", answer: <>The effect depends on the authorisation and nature of the change. An amendment, notification or new application may be necessary, while certain changes are exempt. <a className="font-medium text-primary underline" href={official.amendment}>Official permit amendment guidance.</a></>},
{question: "What documents should the company retain?", answer: <>Employers must verify and retain evidence of lawful stay where required and keep relevant employment and work authorisation records. Requirements vary by status and procedure. <a className="font-medium text-primary underline" href={official.business}>Official employer guidance.</a></>},
{question: "Can Foreigners.pl take over all employer responsibilities?", answer: <>No. We assist with agreed immigration-related documentation and case preparation; the employer remains responsible for its employment obligations and accurate information. We do not certify compliance or guarantee authority outcomes.</>},
{question: "Do you offer support for ongoing HR questions?", answer: <>We can agree a recurring cooperation scope for immigration questions, renewal preparation and employee documentation. This is separate from recruitment, payroll or a formal audit certification.</>},
{question: "Can we get help with both visas and permits?", answer: <>Yes. We can discuss an appropriate package across <Link className="font-medium text-primary underline" href="/companies/work-permits">work permit applications</Link>, <Link className="font-medium text-primary underline" href="/companies/visa-support">employment visa preparation</Link> and residence support; the scope and fees are agreed first.</>},
];
const structured = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Service', '@id': pageUrl + '#service', name: title, description, serviceType: 'Immigration compliance and documentation support for employers', url: pageUrl, provider: organizationReference, areaServed: { '@type': 'Country', name: 'Poland' }, audience: { '@type': 'BusinessAudience', audienceType: 'Employers and HR teams' } },
  breadcrumbs([{ name: 'Home', item: SITE + '/' }, { name: 'For Companies', item: SITE + '/companies' }, { name: 'Immigration Compliance', item: pageUrl }]),
] };
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary';
function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="mb-8 max-w-3xl"><p className="mb-3 text-eyebrow font-semibold text-primary">{label}</p><h2 className="font-display text-3xl leading-tight text-navy md:text-5xl">{title}</h2>{description && <p className="mt-4 text-lg leading-relaxed text-gray-600">{description}</p>}</div>;
}

export default function EmployerImmigrationCompliancePage() {
  return (
    <>
      <Navbar />
      <nav aria-label="Language selection" className="mx-auto max-w-7xl px-4 py-3 text-center"><Link href="/pl/dla-firm/legalnosc-zatrudnienia" hrefLang="pl" lang="pl" className="text-sm font-semibold text-primary underline">Czytaj po polsku →</Link></nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <main className="min-h-screen bg-[#f7f7f7]">
        <section className="bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12">
              <Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span><Link href="/companies" className="hover:text-primary">For Companies</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-navy">Immigration compliance support</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <p className="mb-5 inline-flex rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">FOR EMPLOYERS &amp; HR TEAMS</p>
                <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Immigration compliance <span className="text-primary">support for employers</span> in Poland.</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Foreigners.pl helps HR teams organise foreign employee documentation, check immigration-related employment requirements, prepare renewals and coordinate changes or ongoing residence cases.</p>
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
                <a href="#company-enquiry" className={button + ' mt-5 w-full bg-white text-navy hover:bg-red-50'}>Discuss your HR immigration needs <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section id="support" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading label="Our employer services" title="Practical immigration support for your HR team." description="We help with the immigration side of employing foreign nationals: reviews, documentation and preparation within the scope agreed with your company." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {help.map((item,i) => <article key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafafa] p-5 md:p-6"><p className="mb-5 text-sm font-semibold text-primary">0{i+1}.</p><h3 className="font-display text-2xl leading-tight text-navy">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p></article>)}
            </div>
            <div className="mt-7 rounded-2xl border border-red-200 bg-red-50/60 p-5 text-gray-700">
              <p className="font-semibold text-navy">Lawful stay and permission to work must both be checked</p>
              <p className="mt-2 text-sm leading-relaxed">The right to stay does not necessarily include the right to work, and a work permit alone does not establish lawful stay. Employers must check the relevant conditions before entrusting work to a foreign national. Read the <a href={official.business} className="font-semibold text-primary underline">official employer guidance</a> and <a href={official.employment} className="font-semibold text-primary underline">employment principles</a>.</p>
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
                <Heading label="What to prepare" title="What HR should prepare." description="Start with an overview of your workforce and the specific immigration concerns. Exact requirements depend on each employee’s situation." />
                <ul className="space-y-3 text-gray-700">
                  {["Company location, workforce size and HR contact","Overview of employees’ immigration and work authorisation status","Upcoming visa, residence and permit expiry dates","Planned employment changes and relevant contract conditions","Supporting documents, shared securely only within the agreed review scope"].map(t => <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className="font-bold text-primary">✓</span><span>{t}</span></li>)}
                </ul>
                <p className="mt-5 text-sm text-gray-600">Consult the <a href={official.business} className="font-semibold text-primary underline">official employer requirements</a> and <a href={official.work} className="font-semibold text-primary underline">work permit guidance</a>.</p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 md:p-8">
                <p className="mb-2 text-eyebrow font-semibold text-primary">Company pricing</p>
                <h2 className="font-display text-3xl text-navy">An agreed scope before you pay.</h2>
                <p className="mt-4 leading-relaxed text-gray-600">We quote the agreed review or recurring HR support based on the number of employees and complexity. Government fees, translations and any additional application work are separate unless included in the agreed proposal.</p>
                <div className="my-6 space-y-3 border-y border-gray-200 py-5 text-sm"><div className="flex justify-between gap-4"><span className="text-gray-600">Individual employer case</span><span className="font-semibold text-navy text-right">Request a quote</span></div><div className="flex justify-between gap-4"><span className="text-gray-600">Multiple employees</span><span className="font-semibold text-navy text-right">Tailored proposal</span></div></div>
                <a href="#company-enquiry" className={button + ' w-full bg-navy text-white hover:bg-navy-hover'}>Request your HR support quote <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <Heading label="Employer questions" title="Immigration compliance FAQs for employers." />
              <div className="space-y-3">
                {faq.map(item => <details key={item.question} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{item.question}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 motion-safe:transition-transform">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{item.answer}</div></details>)}
              </div>
              <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-display text-xl text-navy">Related guidance and services</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="/companies" className="text-primary font-semibold underline">Immigration services for employers in Poland</Link></li>
                  <li><Link href="/companies/work-permits" className="text-primary font-semibold underline">Work permit support for employers</Link></li>
                  <li><Link href="/companies/employee-residence-permits" className="text-primary font-semibold underline">Employee residence permit assistance</Link></li>
                  <li><Link href="/companies/visa-support" className="text-primary font-semibold underline">Employment visa support</Link></li>
                <li><Link href="/blog/foreign-employee-job-changes-poland-2027" className="text-primary font-semibold underline">Changes to jobs and contracts</Link></li>
                  <li><Link href="/blog/foreign-employee-permit-renewal-calendar-hr-2027" className="text-primary font-semibold underline">HR renewal calendar</Link></li>
                  <li><Link href="/blog/employer-documents-foreign-workers-poland-2027" className="text-primary font-semibold underline">Employer documentation checklist</Link></li>
                </ul>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-gray-500">General information checked against official sources in December 2026. Individual requirements depend on the circumstances; authorities determine eligibility and timing. We do not provide candidates or guarantee jobs or approvals.</p>
            </div>
          </Container>
        </section>

        <section id="company-enquiry" className="scroll-mt-24 bg-gradient-to-br from-primary to-red-700 py-14 text-white md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div><p className="mb-3 text-eyebrow font-semibold text-red-100">For employers</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Let’s discuss immigration support for your HR team.</h2><p className="mt-4 text-lg leading-relaxed text-white/90">Tell us your company location, workforce size and the immigration issues you want help with. We will discuss the appropriate review or recurring support.</p></div>
              <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto"><CompanyEnquiryForm initialAssistance="Ongoing immigration support" /></div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
