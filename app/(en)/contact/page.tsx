import type { Metadata } from 'next';
import EnquiryNavigation from '@/components/ui/EnquiryNavigation';
import ChristmasAccent from '@/components/ui/ChristmasAccent';
import HeroQuestionnaire from '@/components/ui/HeroQuestionnaire';
import { pageSocialMetadata } from '@/lib/page-social-metadata';

const title = 'Contact Us | Foreigners.pl';
const description = 'Start an enquiry about immigration, driving licence, translations, business or studies in Poland. Tell us what you need and contact our team.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  ...pageSocialMetadata('/contact', title, description),
};

export default function ContactPage() {
  return (
    <main className="min-h-[calc(100svh-4rem)] bg-[#f7f7f7] px-4 py-6 sm:py-10">
      <h1 className="mb-5 text-center font-display text-3xl text-navy sm:mb-7 sm:text-4xl">Contact Us</h1>
      <div id="individual-enquiry" tabIndex={-1} className="relative mx-auto w-full max-w-md scroll-mt-24 focus-visible:outline-2 focus-visible:outline-navy">
        <HeroQuestionnaire enquiryNavigation={<EnquiryNavigation />} reviewBeforeWhatsApp headingLevel={2} />
        <ChristmasAccent variant="card" />
      </div>
    </main>
  );
}
