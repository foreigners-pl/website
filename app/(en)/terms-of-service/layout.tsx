import { pageSocialMetadata } from '@/lib/page-social-metadata';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Terms of Service | Foreigners.pl',
  description: 'Read the Foreigners.pl terms of service in English or Polish.',
  ...pageSocialMetadata('/terms-of-service', 'Terms of Service | Foreigners.pl', 'Read the Foreigners.pl terms of service in English or Polish.'),
  alternates: { canonical: '/terms-of-service' },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
