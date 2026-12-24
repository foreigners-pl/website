import { SERVICE_CATEGORY_LABELS } from '@/lib/content/shared/service-categories';
import { pageSocialMetadata } from '@/lib/page-social-metadata';
import { notFound } from 'next/navigation';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';
import { ServiceHeroSection, TrustSection, QASection, OtherServicesSection } from '@/sections/service';
import {
  immigrationContent,
  drivingContent,
  businessContent,
  languageContent,
  studiesContent,
} from '@/lib/content/services';

// Map service slugs to content
const serviceContent = {
  immigration: immigrationContent,
  driving: drivingContent,
  business: businessContent,
  language: languageContent,
  studies: studiesContent,
} as const;

type ServiceSlug = keyof typeof serviceContent;

// Generate static params for all service pages
export async function generateStaticParams() {
  return Object.keys(serviceContent).map((service) => ({
    service,
  }));
}

// Generate metadata for each service page
export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  
  if (!(service in serviceContent)) {
    return {
      title: 'Service Not Found',
    };
  }

  const content = serviceContent[service as ServiceSlug];
  
  return {
    title: `${content.hero.title} Services | Foreigners in Poland`,
    description: content.hero.subtitle,
    alternates: { canonical: `/services/${service}` },
    ...pageSocialMetadata(`/services/${service}`, `${content.hero.title} Services | Foreigners in Poland`, content.hero.subtitle),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;

  // Check if service exists
  if (!(service in serviceContent)) {
    notFound();
  }

  const content = serviceContent[service as ServiceSlug];
  const pageUrl = SITE + '/services/' + service;
  const structured = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': pageUrl + '#service', name: content.hero.title + ' services', description: content.hero.subtitle, url: pageUrl, provider: organizationReference, areaServed: { '@type': 'Country', name: 'Poland' } },
    breadcrumbs([{ name: 'Home', item: SITE + '/' }, { name: content.hero.title, item: pageUrl }]),
  ] };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <main>
        <ServiceHeroSection
          title={SERVICE_CATEGORY_LABELS[service] ?? content.hero.title}
          subtitle={content.hero.subtitle}
          description={content.hero.description}
          ctaButton={content.hero.ctaButton}
          formTitle={content.hero.formTitle}
          formSource={content.hero.formSource}
          service={service}
        />
        
        <TrustSection
          heading={content.trust.heading}
          subheading={content.trust.subheading}
          description={content.trust.description}
        />
        
        {service === 'immigration' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <a href="/services/immigration/trc" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-primary sm:p-6">
              <div>
                <h2 className="font-display text-2xl text-navy">Temporary Residence Card (TRC) assistance</h2>
                <p className="mt-1 text-gray-600">First application, renewal or assistance with a pending case.</p>
              </div>
              <span className="font-semibold text-primary">Explore TRC support →</span>
            </a>
            <a href="/services/immigration/trc-takeover" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-primary sm:p-6">
              <div>
                <h2 className="font-display text-2xl text-navy">TRC takeover and delayed cases</h2>
                <p className="mt-1 text-gray-600">Already applied? Get help reviewing your pending application and next steps.</p>
              </div>
              <span className="font-semibold text-primary">Explore takeover support →</span>
            </a>
            <a href="/services/immigration/trc-work-checklist" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-primary sm:p-6"><div><h2 className="font-display text-2xl text-navy">Work-based TRC document checklist</h2><p className="mt-1 text-gray-600">Prepare your MOS application, employer Annex 1 and supporting documents.</p></div><span className="font-semibold text-primary">View checklist →</span></a>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-primary">
              <a href="/companies" className="hover:underline">Immigration support for employers and HR teams →</a>
              <a href="/services/immigration/trc-katowice" className="hover:underline">TRC assistance in Katowice →</a>
              <a href="/services/immigration/trc-warsaw" className="hover:underline">TRC assistance in Warsaw →</a>
            </div>
          </div>
        )}

        <QASection
          title={content.qa.title}
          searchPlaceholder={content.qa.searchPlaceholder}
          items={content.qa.items}
        />
        
        <OtherServicesSection
          heading={content.otherServices.heading}
          ctaButton={content.otherServices.ctaButton}
          alternativeText={content.otherServices.alternativeText}
          categories={Object.keys(serviceContent).filter(category => category !== service)}
        />
      </main>
    </>
  );
}