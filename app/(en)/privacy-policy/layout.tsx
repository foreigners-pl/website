import { pageSocialMetadata } from '@/lib/page-social-metadata';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Foreigners.pl',
  description: 'Read the Foreigners.pl privacy policy in English or Polish.',
  ...pageSocialMetadata('/privacy-policy', 'Privacy Policy | Foreigners.pl', 'Read the Foreigners.pl privacy policy in English or Polish.'),
  alternates: { canonical: '/privacy-policy' },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
