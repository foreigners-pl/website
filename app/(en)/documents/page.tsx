import { pageSocialMetadata } from '@/lib/page-social-metadata';
import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { DocumentsHeroSection, DocumentsContentSection } from '@/sections/documents';

export const metadata: Metadata = {
  alternates: { canonical: '/documents' },
  title: 'Documents | FOREIGNERS.pl',
  description: 'Essential documents and forms for immigration services in Poland.',
  ...pageSocialMetadata('/documents', 'Documents | FOREIGNERS.pl', 'Essential documents and forms for immigration services in Poland.'),
};

export default function DocumentsPage() {
  return (
    <>
      <a href="#documents-main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-3 focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-navy">
        Skip to main content
      </a>
      <Navbar />
      <main id="documents-main" tabIndex={-1} className="bg-gray-50 min-h-screen">
        <DocumentsHeroSection />
        <DocumentsContentSection />
      </main>
      <Footer />
    </>
  );
}