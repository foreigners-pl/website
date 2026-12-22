import type { Metadata } from 'next';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  CompaniesHeroSection,
  BenefitsSection,
  ServicesSection,
  ProcessSection,
  CompaniesFormSection,
  CompaniesQASection,
} from '@/sections/companies';

export const metadata: Metadata = {
  alternates: { canonical: '/companies' },
  title: 'Immigration Services for Employers in Poland | Foreigners.pl',
  description: 'Employer immigration support in Poland: work permits, employment-related visas, employee residence cards (TRC), document checks and HR assistance. Request a company quote.',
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
        <BenefitsSection />
        <ServicesSection />
        <ProcessSection />
        <CompaniesQASection />
        <CompaniesFormSection />
      </main>
      <Footer />
    </>
  );
}
