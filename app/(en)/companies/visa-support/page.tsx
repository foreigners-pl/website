import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import CompanyEnquiryForm from '@/components/ui/CompanyEnquiryForm';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';

const path = '/companies/visa-support';
const pageUrl = SITE + path;
const title = "Employment Visa Support for Employers in Poland";
const description = "Employment-related visa assistance in Poland for employers and HR teams: work authorization documents, consular preparation and employee onboarding. Request a company quote.";
export const metadata: Metadata = {title: title + ' | Foreigners.pl', description, alternates: {canonical: path, languages: { en: path, pl: '/pl/dla-firm/wizy-pracownicze', 'x-default': path }}, openGraph: {title, description, url: pageUrl, siteName: 'Foreigners.pl', type: 'website', images: ['/branding/logo.png']}};
const official = {
  "visa": "https://www.gov.pl/web/udsc-en/visas",
  "national": "https://mos.cudzoziemcy.gov.pl/en/options/intentional-arrival/lack-of-title-presidential/visa-necessary/work/over-3-months-to-12-months/",
  "work": "https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/",
  "application": "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/visas-movement-free/visas/completing-and-submitting-the-application/",
  "employment": "https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/principles-general/"
};
const situations = [
  {
    "title": "Hiring an employee from abroad",
    "description": "You have selected a candidate and need to coordinate work authorisation and the visa documents for their planned arrival."
  },
  {
    "title": "Preparing multiple employee arrivals",
    "description": "Your HR team needs a consistent document checklist and a clear division of responsibilities across multiple cases."
  },
  {
    "title": "Unclear entry or work status",
    "description": "An employee already has a visa or residence document and you need to check its relevance to the proposed employment."
  }
];
const help = [
  {
    "title": "Visa route assessment",
    "description": "Review the intended employment, duration, nationality and residence situation to identify the appropriate visa or entry pathway."
  },
  {
    "title": "Employer documentation",
    "description": "Help organise genuine employment documents and appropriate work authorisation evidence for the employee’s application."
  },
  {
    "title": "Consular application preparation",
    "description": "Guide the employee on the applicable consular documentation and application steps, including checking the relevant Polish mission’s instructions."
  },
  {
    "title": "Arrival and next steps",
    "description": "Discuss lawful entry, work status and potential residence permit support before the employee begins work or remains longer."
  }
];
const steps = [
  {
    "title": "Describe your planned hires",
    "text": "Tell us how many employees you are hiring, their current country of residence and the intended work in Poland."
  },
  {
    "title": "Agree the scope of support",
    "text": "We review the circumstances, identify the relevant application route and explain what employer and employee documents are needed."
  },
  {
    "title": "Prepare the documentation",
    "text": "HR supplies accurate employment information and necessary work authorisation documents; the employee gathers personal and consular documents."
  },
  {
    "title": "Coordinate next steps",
    "text": "The employee follows the consulate’s filing process. We help with agreed preparation and follow-up; the consul decides the visa application."
  }
];
const faq = [
{question: "Who applies for an employment visa?", answer: <>The foreign employee applies through the relevant Polish consular process. Employers provide genuine supporting employment and work authorisation documents. See the <a className="font-medium text-primary underline" href={official.visa}>Office for Foreigners visa guidance</a>.</>},
{question: "When is a Polish national D visa relevant?", answer: <>For a foreign national who requires a visa and intends to enter Poland for non-seasonal employment lasting more than three months, a national employment visa may be appropriate. The competent Polish consulate provides case-specific requirements. <a className="font-medium text-primary underline" href={official.national}>Official visa route guidance.</a></>},
{question: "Is a work permit the same as an employment visa?", answer: <>No. A work permit concerns permission to perform specified work, whereas a visa concerns entry and stay. Depending on the individual’s situation, both may be necessary. <Link className="font-medium text-primary underline" href="/companies/work-permits">Explore employer work permit support.</Link></>},
{question: "Can an employee start work as soon as a visa is issued?", answer: <>Not automatically. The employer must check that the employee has a valid basis for stay which permits work and the necessary work authorisation or exemption. See the <a className="font-medium text-primary underline" href={official.employment}>official lawful employment guidance</a>.</>},
{question: "What does the employer need to provide?", answer: <>Common starting points include genuine job and contract details and evidence of work authorisation if required. The relevant consulate specifies its exact visa checklist. <a className="font-medium text-primary underline" href={official.application}>Official application guidance.</a></>},
{question: "Can you guarantee a visa or an appointment?", answer: <>No. The consular authority controls appointment availability, filing requirements and visa decisions. We assist with agreed preparation and coordination, not guaranteed outcomes.</>},
{question: "What if employees need to remain in Poland after arrival?", answer: <>We can discuss an appropriate residence route based on each employee’s circumstances. See <Link className="font-medium text-primary underline" href="/companies/employee-residence-permits">employee residence permit assistance</Link>.</>},
{question: "Can we arrange support for multiple hires?", answer: <>Yes, we can discuss a scope for individual or multiple employee cases, including work permit and visa preparation where applicable. Fees are agreed individually; consular and third-party charges are separate.</>},
];
const structured = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Service', '@id': pageUrl + '#service', name: title, description, serviceType: 'Employment-related visa application assistance for employers', url: pageUrl, provider: organizationReference, areaServed: { '@type': 'Country', name: 'Poland' }, audience: { '@type': 'BusinessAudience', audienceType: 'Employers and HR teams' } },
  breadcrumbs([{ name: 'Home', item: SITE + '/' }, { name: 'For Companies', item: SITE + '/companies' }, { name: 'Employee Visa Support', item: pageUrl }]),
] };
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary';
function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="mb-8 max-w-3xl"><p className="mb-3 text-eyebrow font-semibold text-primary">{label}</p><h2 className="font-display text-3xl leading-tight text-navy md:text-5xl">{title}</h2>{description && <p className="mt-4 text-lg leading-relaxed text-gray-600">{description}</p>}</div>;
}

export default function EmployeeVisaSupportPage() {
  return (
    <>
      <Navbar />
      <nav aria-label="Language selection" className="mx-auto max-w-7xl px-4 py-3 text-center"><Link href="/pl/dla-firm/wizy-pracownicze" hrefLang="pl" lang="pl" className="text-sm font-semibold text-primary underline">Czytaj po polsku →</Link></nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <main className="min-h-screen bg-[#f7f7f7]">
        <section className="bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12">
              <Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span><Link href="/companies" className="hover:text-primary">For Companies</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-navy">Employee visa support</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <p className="mb-5 inline-flex rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">FOR EMPLOYERS &amp; HR TEAMS</p>
                <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Employment visa <span className="text-primary">support for employers</span> in Poland.</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Foreigners.pl helps employers coordinate employment-related visa preparation for foreign hires: work authorisation documents, consular requirements and the next steps before arrival in Poland.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="#company-enquiry" className={button + ' bg-navy text-white hover:bg-navy-hover'}>Request a company quote <span aria-hidden="true">→</span></a>
                  <a href="#support" className={button + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'}>Explore employee visa support</a>
                </div>
                <p className="mt-6 text-sm font-medium text-gray-600">Support across Poland · Individual cases or recurring cooperation</p>
              </div>
              <div className="rounded-3xl bg-navy p-5 text-white shadow-xl sm:p-8">
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-red-200 uppercase">For your business</p>
                <h2 className="font-display text-2xl leading-tight text-white sm:text-3xl">Which situation describes your company?</h2>
                <div className="mt-6 space-y-3">
                  {situations.map((s,i) => <div key={s.title} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 sm:gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-red-100">0{i+1}</span><div><h3 className="font-semibold text-white">{s.title}</h3><p className="mt-1 text-sm leading-relaxed text-gray-200">{s.description}</p></div></div>)}
                </div>
                <a href="#company-enquiry" className={button + ' mt-5 w-full bg-white text-navy hover:bg-red-50'}>Discuss your planned employee arrivals <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section id="support" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading label="Our employer services" title="Support with employment visa preparation and employer documents." description="Employers and employees have different responsibilities. We help organise the agreed documentation and clarify the application route before employees travel." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {help.map((item,i) => <article key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafafa] p-5 md:p-6"><p className="mb-5 text-sm font-semibold text-primary">0{i+1}.</p><h3 className="font-display text-2xl leading-tight text-navy">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p></article>)}
            </div>
            <div className="mt-7 rounded-2xl border border-red-200 bg-red-50/60 p-5 text-gray-700">
              <p className="font-semibold text-navy">A visa and a work permit are different documents</p>
              <p className="mt-2 text-sm leading-relaxed">A visa does not automatically authorise every type of work. The employee must have a lawful basis to stay that permits employment and any necessary work authorisation. Visa applications are decided by the competent consulate. Read the <a href={official.visa} className="font-semibold text-primary underline">official visa information</a> and <a href={official.work} className="font-semibold text-primary underline">work permit guidance</a>.</p>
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
                <Heading label="What to prepare" title="What HR should prepare." description="Requirements vary by nationality, job, the employee’s circumstances and the competent consulate. These are starting points, not a complete application checklist." />
                <ul className="space-y-3 text-gray-700">
                  {["Company registration details and authorised contact","Genuine offer or contract details, role, pay and employment conditions","Work permit or other authorisation evidence where required","Intended arrival date, duration and employee’s current country of residence","Additional consular documents, shared securely only when necessary"].map(t => <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className="font-bold text-primary">✓</span><span>{t}</span></li>)}
                </ul>
                <p className="mt-5 text-sm text-gray-600">Read the <a href={official.national} className="font-semibold text-primary underline">national employment visa guidance</a> and <a href={official.application} className="font-semibold text-primary underline">official application instructions</a>.</p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 md:p-8">
                <p className="mb-2 text-eyebrow font-semibold text-primary">Company pricing</p>
                <h2 className="font-display text-3xl text-navy">An agreed scope before you pay.</h2>
                <p className="mt-4 leading-relaxed text-gray-600">We quote the agreed visa preparation support according to the number of employees, their situation and assistance required. Government and consular charges, translations and other services are separate.</p>
                <div className="my-6 space-y-3 border-y border-gray-200 py-5 text-sm"><div className="flex justify-between gap-4"><span className="text-gray-600">Individual employer case</span><span className="font-semibold text-navy text-right">Request a quote</span></div><div className="flex justify-between gap-4"><span className="text-gray-600">Multiple employees</span><span className="font-semibold text-navy text-right">Tailored proposal</span></div></div>
                <a href="#company-enquiry" className={button + ' w-full bg-navy text-white hover:bg-navy-hover'}>Request your employee visa quote <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <Heading label="Employer questions" title="Employment visa FAQs for HR." />
              <div className="space-y-3">
                {faq.map(item => <details key={item.question} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{item.question}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 motion-safe:transition-transform">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{item.answer}</div></details>)}
              </div>
              <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-display text-xl text-navy">Related guidance and services</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="/companies" className="text-primary font-semibold underline">Immigration services for employers in Poland</Link></li>
                  <li><Link href="/companies/work-permits" className="text-primary font-semibold underline">Work permit support for employers</Link></li>
                  <li><Link href="/companies/employee-residence-permits" className="text-primary font-semibold underline">Employee residence permit assistance</Link></li>
                  <li><Link href="/companies/immigration-compliance" className="text-primary font-semibold underline">Immigration compliance support for employers</Link></li>
                <li><Link href="/blog/hiring-foreign-employees-poland-2027-hr-checklist" className="text-primary font-semibold underline">Hiring foreign employees in Poland: HR checklist</Link></li>
                  <li><Link href="/blog/employee-work-visa-poland-hr-prearrival-2027" className="text-primary font-semibold underline">Employee visa: pre-arrival checklist</Link></li>
                </ul>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-gray-500">General information checked against official sources in December 2026. Individual requirements depend on the circumstances; authorities determine eligibility and timing. We do not provide candidates or guarantee jobs or approvals.</p>
            </div>
          </Container>
        </section>

        <section id="company-enquiry" className="scroll-mt-24 bg-gradient-to-br from-primary to-red-700 py-14 text-white md:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div><p className="mb-3 text-eyebrow font-semibold text-red-100">For employers</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Let’s discuss visa support for your new hires.</h2><p className="mt-4 text-lg leading-relaxed text-white/90">Tell us your company location, number of employees and where your candidates currently live. We will discuss the appropriate support and quote.</p></div>
              <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto"><CompanyEnquiryForm initialAssistance="Employment-related visa support" /></div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
