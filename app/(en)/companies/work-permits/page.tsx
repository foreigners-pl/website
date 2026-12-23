import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import CompanyEnquiryForm from '@/components/ui/CompanyEnquiryForm';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';

const path = '/companies/work-permits';
const pageUrl = SITE + path;
const title = 'Work Permit Assistance for Employers in Poland';
const description = 'Work permit support for companies hiring foreign employees in Poland. Get help with employer documents, online applications and lawful employment checks. Request a company quote.';
export const metadata: Metadata = {
  title: title + ' | Foreigners.pl', description,
  alternates: { canonical: path, languages: { en: path, pl: '/pl/dla-firm/zezwolenia-na-prace', 'x-default': path } },
  openGraph: { title, description, url: pageUrl, siteName: 'Foreigners.pl', type: 'website', images: ['/branding/logo.png'] },
};

const official = {
  work: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/',
  employment: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/principles-general/',
  change: 'https://www.gov.pl/web/family/thats-a-given-labour-market-laws-will-come-into-effect-on-1-june-2025',
  portal: 'https://www.praca.gov.pl/',
  katowice: 'https://www.katowice.uw.gov.pl/usluga/cudzoziemcy/zezwolenie-na-prace-cudzoziemca-na-rzecz-polskiego-podmiotu-powierzajacego-prace-cudzoziemcowi',
  warsaw: 'https://www.gov.pl/web/uw-mazowiecki/zezwolenie-na-prace-cudzoziemca-na-rzecz-polskiego-podmiotu-powierzajacego-prace-cudzoziemcowi',
};

const situations = [
  { title: 'Hiring from abroad', description: 'You have selected an international candidate and need to identify the applicable work authorisation and employment-related visa steps.' },
  { title: 'Hiring someone already in Poland', description: 'You need to check the candidate’s residence status and right to work for your company before they begin employment.' },
  { title: 'Managing a foreign workforce', description: 'You regularly hire foreign employees or need assistance reviewing upcoming expiries, changes and new work authorisation needs.' },
];

const help = [
  { title: 'Assess the employment route', description: 'Review the employee’s nationality, residence status and proposed job to identify whether a work permit, declaration, exemption or other route may apply.' },
  { title: 'Prepare employer documents', description: 'Help organise company information, employment conditions and required attachments for the relevant application.' },
  { title: 'Support the online procedure', description: 'Guide the employer through the applicable filing process and agree what preparation or representation is included.' },
  { title: 'Plan the next steps', description: 'Help assess office requests, document changes, renewals and related visa or residence procedures within the agreed scope.' },
];

const steps = [
  { title: 'Tell us about your company', text: 'Share your workforce needs, company location, approximate number of candidates and planned hiring timeline.' },
  { title: 'Identify the required authorisation', text: 'We review the circumstances and agree on the support, responsibilities and quote before work starts.' },
  { title: 'Prepare and file', text: 'Your company and employee provide accurate information and required evidence. We help prepare the relevant application and coordinate the agreed steps.' },
  { title: 'Follow up and plan onboarding', text: 'Respond to any requests within the agreed service scope. Confirm the right to stay and work before employment starts and assess any relevant changes.' },
];

const faq = [
  { question: 'Who applies for a Polish work permit: the employer or the employee?', answer: <>For an employer-sponsored work permit, the employer is the applicant. The procedure is handled electronically through <a className="font-medium text-primary underline" href={official.portal}>praca.gov.pl</a>. We assist with the employer’s paperwork and agreed filing steps. The employee supplies their relevant documents.</> },
  { question: 'Does every foreign employee need a work permit in Poland?', answer: <>No. Some foreign nationals have access to the Polish labour market without a separate work permit; others may qualify for a declaration or need a permit. The correct route depends on the person’s residence status, nationality, role and circumstances. Check the <a className="font-medium text-primary underline" href={official.employment}>official employment principles</a> before work begins.</> },
  { question: 'Is a work permit the same as a visa or a temporary residence card?', answer: <>No. A work permit authorises employment under its specified conditions; a lawful basis of stay permitting employment is also needed. A visa or a temporary residence and work permit may be relevant depending on the employee’s case. See our <Link className="font-medium text-primary underline" href="/services/immigration/trc-work-checklist">work-based residence permit checklist</Link>.</> },
  { question: 'Do old Type A, B, C and other permit labels still apply?', answer: <>The employment rules changed on 1 June 2025. The current official guidance describes permits for a Polish entity, a specific function, secondment by a foreign entity and seasonal work. Earlier terminology may still appear in older records. We assess the appropriate current category using <a className="font-medium text-primary underline" href={official.work}>official work permit guidance</a>.</> },
  { question: 'Can we hire someone while waiting for a work permit?', answer: <>A pending application alone does not establish the right to work. The employee must already have a valid basis for the particular employment and lawful stay permitting work. We recommend checking the individual circumstances before scheduling a start date.</> },
  { question: 'What if an employee changes their role, employer or working conditions?', answer: <>Changes may affect the existing work authorisation or require a notification or a new procedure. Review the proposed change before implementing it rather than assuming the existing permit remains sufficient.</> },
  { question: 'How long does a work permit take and what does assistance cost?', answer: <>Processing depends on the permit, the competent authority and the case. We do not guarantee an approval or decision date. We quote our assistance based on the number of cases and the agreed service scope; official fees are separate.</> },
  { question: 'Can Foreigners.pl help with more than one employee?', answer: <>Yes, we can discuss a single case or regular support for several employees. Tell us your company location, approximate headcount and the immigration needs you expect. We will agree the appropriate scope and fee.</> },
];

const structured = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Service', '@id': pageUrl + '#service', name: title, description, serviceType: 'Employer work permit application assistance', url: pageUrl, provider: organizationReference, areaServed: { '@type': 'Country', name: 'Poland' }, audience: { '@type': 'BusinessAudience', audienceType: 'Employers and HR teams' } },
  breadcrumbs([{ name: 'Home', item: SITE + '/' }, { name: 'For Companies', item: SITE + '/companies' }, { name: 'Work Permits for Employers', item: pageUrl }]),
] };
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary';
function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="mb-8 max-w-3xl"><p className="mb-3 text-eyebrow font-semibold text-primary">{label}</p><h2 className="font-display text-3xl leading-tight text-navy md:text-5xl">{title}</h2>{description && <p className="mt-4 text-lg leading-relaxed text-gray-600">{description}</p>}</div>;
}

export default function WorkPermitsForEmployersPage() {
  return (
    <>
      <Navbar />
      <nav aria-label="Language selection" className="mx-auto max-w-7xl px-4 py-3 text-center"><Link href="/pl/dla-firm/zezwolenia-na-prace" hrefLang="pl" lang="pl" className="text-sm font-semibold text-primary underline">Czytaj po polsku →</Link></nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <main className="min-h-screen bg-[#f7f7f7]">
        <section className="bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12">
              <Link href="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span><Link href="/companies" className="hover:text-primary">For Companies</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-navy">Work permit assistance</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <p className="mb-5 inline-flex rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">FOR EMPLOYERS &amp; HR TEAMS</p>
                <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[62px]">Work permit assistance <span className="text-primary">for employers</span> in Poland.</h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Hiring a foreign employee? Foreigners.pl helps companies identify the appropriate work authorisation, prepare employer documents and navigate legal employment formalities in Poland.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="#company-enquiry" className={button + ' bg-navy text-white hover:bg-navy-hover'}>Request a company quote <span aria-hidden="true">→</span></a>
                  <a href="#support" className={button + ' border border-gray-300 bg-white text-navy hover:border-primary hover:text-primary'}>Explore work permit support</a>
                </div>
                <p className="mt-6 text-sm font-medium text-gray-600">Support across Poland · Individual cases or recurring cooperation</p>
              </div>
              <div className="rounded-3xl bg-navy p-5 text-white shadow-xl sm:p-8">
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-red-200 uppercase">For your business</p>
                <h2 className="font-display text-2xl leading-tight text-white sm:text-3xl">Which situation describes your company?</h2>
                <div className="mt-6 space-y-3">
                  {situations.map((s,i) => <div key={s.title} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 sm:gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-red-100">0{i+1}</span><div><h3 className="font-semibold text-white">{s.title}</h3><p className="mt-1 text-sm leading-relaxed text-gray-200">{s.description}</p></div></div>)}
                </div>
                <a href="#company-enquiry" className={button + ' mt-5 w-full bg-white text-navy hover:bg-red-50'}>Discuss your hiring needs <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section id="support" className="scroll-mt-24 bg-white py-14 md:py-20">
          <Container>
            <Heading label="Our employer services" title="Support with your work permit paperwork." description="We help determine and prepare the relevant employer-side procedure. Your company remains responsible for lawful employment, and authorities decide applications." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {help.map((item,i) => <article key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafafa] p-5 md:p-6"><p className="mb-5 text-sm font-semibold text-primary">0{i+1}.</p><h3 className="font-display text-2xl leading-tight text-navy">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{item.description}</p></article>)}
            </div>
            <div className="mt-7 rounded-2xl border border-red-200 bg-red-50/60 p-5 text-gray-700">
              <p className="font-semibold text-navy">Current work permit procedure in Poland</p>
              <p className="mt-2 text-sm leading-relaxed">Since 1 June 2025, work permit applications have been filed electronically through praca.gov.pl. The former labour-market test was replaced under the new legislation. The correct procedure depends on the employer and proposed employment. See <a href={official.work} className="font-semibold text-primary underline">official permit categories</a> and the <a href={official.change} className="font-semibold text-primary underline">Ministry’s information about the reform</a>.</p>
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
                <Heading label="What to prepare" title="A starting checklist for employers." description="Exact requirements vary by application. We review which attachments and evidence are needed for the individual case." />
                <ul className="space-y-3 text-gray-700">
                  {['Company name, registered office and registration details','Proposed role, job duties, work location, hours and remuneration','Planned start date and anticipated period of employment','Employee’s nationality and current residence / work authorisation status','Relevant documents and authorisations, to be shared securely after the scope is agreed'].map(t => <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className="font-bold text-primary">✓</span><span>{t}</span></li>)}
                </ul>
                <p className="mt-5 text-sm text-gray-600">For region-specific application instructions: <a href={official.katowice} className="text-primary font-semibold underline">Katowice / Silesia</a> · <a href={official.warsaw} className="text-primary font-semibold underline">Warsaw / Mazovia</a>.</p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 md:p-8">
                <p className="mb-2 text-eyebrow font-semibold text-primary">Company pricing</p>
                <h2 className="font-display text-3xl text-navy">An agreed scope before you pay.</h2>
                <p className="mt-4 leading-relaxed text-gray-600">We quote professional assistance according to the number of employees, the type of applications and the support needed. Government fees, translations and any additional services are separate.</p>
                <div className="my-6 space-y-3 border-y border-gray-200 py-5 text-sm"><div className="flex justify-between gap-4"><span className="text-gray-600">Individual employer case</span><span className="font-semibold text-navy text-right">Request a quote</span></div><div className="flex justify-between gap-4"><span className="text-gray-600">Multiple employees</span><span className="font-semibold text-navy text-right">Tailored proposal</span></div></div>
                <a href="#company-enquiry" className={button + ' w-full bg-navy text-white hover:bg-navy-hover'}>Request your work permit quote <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <Heading label="Employer questions" title="Work permit FAQs for companies." />
              <div className="space-y-3">
                {faq.map(item => <details key={item.question} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{item.question}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 motion-safe:transition-transform">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{item.answer}</div></details>)}
              </div>
              <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-display text-xl text-navy">Related guidance and services</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="/companies" className="text-primary font-semibold underline">Immigration services for employers in Poland</Link></li>
                  <li><Link href="/blog/poland-work-permit-guide-2027" className="text-primary font-semibold underline">Poland work permit guide for foreign employees (2027)</Link></li>
                  <li><Link href="/companies/employee-residence-permits" className="text-primary font-semibold underline">Employee residence permit support for employers</Link></li>
                  <li><Link href="/services/immigration/trc" className="text-primary font-semibold underline">Temporary Residence Card assistance</Link></li>
                  <li><Link href="/services/immigration/trc-work-checklist" className="text-primary font-semibold underline">Work-based TRC document checklist</Link></li>
                <li><Link href="/companies/visa-support" className="text-primary font-semibold underline">Employment visa support</Link></li>
                  <li><Link href="/companies/immigration-compliance" className="text-primary font-semibold underline">Immigration compliance support for employers</Link></li>
                <li><Link href="/blog/hiring-foreign-employees-poland-2027-hr-checklist" className="text-primary font-semibold underline">Hiring foreign employees in Poland: HR checklist</Link></li>
                  <li><Link href="/blog/work-permit-vs-trc-poland-employer-guide-2027" className="text-primary font-semibold underline">Work permit vs. TRC</Link></li>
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
              <div><p className="mb-3 text-eyebrow font-semibold text-red-100">For employers</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Let’s discuss your company’s work permit needs.</h2><p className="mt-4 text-lg leading-relaxed text-white/90">Tell us how many employees need help and where your company operates. We will suggest the appropriate cooperation model and quote.</p></div>
              <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto"><CompanyEnquiryForm initialAssistance="Work permit assistance" /></div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
