import type { Metadata } from 'next';
import Home from './HomePageContent';
import { jsonLd, organization, website } from '@/lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  verification: { google: '6VHCk6oGQi-1T3uOSupyBRI920WP_XF4BrHL0IiqfuA' },
};

export default function HomePage() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@graph': [organization, website] }) }} /><Home /></>;
}
