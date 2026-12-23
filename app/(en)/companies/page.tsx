import { pageSocialMetadata } from '@/lib/page-social-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import {
  CompaniesHeroSection,
  BenefitsSection,
  ServicesSection,
  ProcessSection,
  CompaniesFormSection,
  CompaniesQASection,
} from '@/sections/companies';

export const metadata: Metadata = {
  alternates: { canonical: '/companies', languages: { en: '/companies', pl: '/pl/dla-firm', 'x-default': '/companies' } },
  title: 'Immigration Services for Employers in Poland | Foreigners.pl',
  description: 'Employer immigration support in Poland: work permits, employment-related visas, employee residence cards (TRC), document checks and HR assistance. Request a company quote.',
  ...pageSocialMetadata('/companies', 'Immigration Services for Employers in Poland | Foreigners.pl', 'Employer immigration support in Poland: work permits, employment-related visas, employee residence cards (TRC), document checks and HR assistance. Request a company quote.'),
};

const pageUrl = SITE + '/companies';
const structured = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Service', '@id': pageUrl + '#service', name: 'Immigration services for employers in Poland', serviceType: 'Employer immigration and work authorisation assistance', url: pageUrl, provider: organizationReference, areaServed: { '@type': 'Country', name: 'Poland' }, audience: { '@type': 'BusinessAudience', audienceType: 'Employers and HR teams' } },
  breadcrumbs([{ name: 'Home', item: SITE + '/' }, { name: 'For Companies', item: pageUrl }]),
] };

export default function CompaniesPage() {
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <main>
        <CompaniesHeroSection />
        <div className="mx-auto max-w-7xl px-4 py-3 text-center"><Link href="/pl/dla-firm" hrefLang="pl" lang="pl" className="text-sm font-semibold text-primary underline">Wersja polska: obsługa cudzoziemców dla firm →</Link></div>
        <BenefitsSection />
        <ServicesSection />
        <ProcessSection />
        <CompaniesQASection />
        <section className="bg-gray-50 py-14 md:py-20">
          <Container>
            <div className="mb-8 max-w-3xl">
              <p className="mb-3 text-eyebrow font-semibold text-primary">For HR teams</p>
              <h2 className="font-display text-3xl leading-tight text-navy md:text-5xl">Employer immigration guides and checklists</h2>
              <p className="mt-4 text-lg text-gray-600">Practical information on preparing documents, hiring and retaining foreign employees in Poland.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl border border-gray-200 bg-white p-6"><h3 className="font-display text-xl text-navy"><Link href="/blog/hiring-foreign-employees-poland-2027-hr-checklist" className="hover:text-primary">Hiring foreign employees in Poland: HR checklist</Link></h3><p className="mt-3 text-sm leading-relaxed text-gray-600">A practical start-to-finish overview for employers.</p><Link href="/blog/hiring-foreign-employees-poland-2027-hr-checklist" className="mt-4 inline-block text-sm font-semibold text-primary underline" aria-label="Read Hiring foreign employees in Poland: HR checklist">Read guide →</Link></article>
              <article className="rounded-2xl border border-gray-200 bg-white p-6"><h3 className="font-display text-xl text-navy"><Link href="/blog/work-permit-vs-trc-poland-employer-guide-2027" className="hover:text-primary">Work permit vs. TRC</Link></h3><p className="mt-3 text-sm leading-relaxed text-gray-600">Understand the difference between work permission and residence.</p><Link href="/blog/work-permit-vs-trc-poland-employer-guide-2027" className="mt-4 inline-block text-sm font-semibold text-primary underline" aria-label="Read Work permit vs. TRC">Read guide →</Link></article>
              <article className="rounded-2xl border border-gray-200 bg-white p-6"><h3 className="font-display text-xl text-navy"><Link href="/blog/foreign-employee-job-changes-poland-2027" className="hover:text-primary">Changes to jobs and contracts</Link></h3><p className="mt-3 text-sm leading-relaxed text-gray-600">What to review before changing an employee’s terms.</p><Link href="/blog/foreign-employee-job-changes-poland-2027" className="mt-4 inline-block text-sm font-semibold text-primary underline" aria-label="Read Changes to jobs and contracts">Read guide →</Link></article>
              <article className="rounded-2xl border border-gray-200 bg-white p-6"><h3 className="font-display text-xl text-navy"><Link href="/blog/employee-work-visa-poland-hr-prearrival-2027" className="hover:text-primary">Employee visa: pre-arrival checklist</Link></h3><p className="mt-3 text-sm leading-relaxed text-gray-600">Coordinate documents before a new hire travels.</p><Link href="/blog/employee-work-visa-poland-hr-prearrival-2027" className="mt-4 inline-block text-sm font-semibold text-primary underline" aria-label="Read Employee visa: pre-arrival checklist">Read guide →</Link></article>
              <article className="rounded-2xl border border-gray-200 bg-white p-6"><h3 className="font-display text-xl text-navy"><Link href="/blog/foreign-employee-permit-renewal-calendar-hr-2027" className="hover:text-primary">HR renewal calendar</Link></h3><p className="mt-3 text-sm leading-relaxed text-gray-600">Organise expiry dates and follow-up responsibilities.</p><Link href="/blog/foreign-employee-permit-renewal-calendar-hr-2027" className="mt-4 inline-block text-sm font-semibold text-primary underline" aria-label="Read HR renewal calendar">Read guide →</Link></article>
              <article className="rounded-2xl border border-gray-200 bg-white p-6"><h3 className="font-display text-xl text-navy"><Link href="/blog/employer-documents-foreign-workers-poland-2027" className="hover:text-primary">Employer documentation checklist</Link></h3><p className="mt-3 text-sm leading-relaxed text-gray-600">Know what to check and prepare before day one.</p><Link href="/blog/employer-documents-foreign-workers-poland-2027" className="mt-4 inline-block text-sm font-semibold text-primary underline" aria-label="Read Employer documentation checklist">Read guide →</Link></article>
            </div>
            <Link href="/blog/category/companies" className="mt-6 inline-block font-semibold text-primary underline">All employer articles →</Link>
          </Container>
        </section>
        <CompaniesFormSection />
      </main>
      <Footer />
    </>
  );
}
