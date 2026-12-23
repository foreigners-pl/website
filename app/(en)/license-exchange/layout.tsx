import { pageSocialMetadata } from '@/lib/page-social-metadata';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Driving Licence Exchange in Poland | Foreigners.pl',
  description: 'Help exchanging a foreign driving licence in Poland. Find out how Foreigners.pl can help with the steps and paperwork.',
  ...pageSocialMetadata('/license-exchange', 'Driving Licence Exchange in Poland | Foreigners.pl', 'Help exchanging a foreign driving licence in Poland. Find out how Foreigners.pl can help with the steps and paperwork.'),
  alternates: { canonical: '/license-exchange' },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
