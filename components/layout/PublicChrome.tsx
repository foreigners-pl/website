'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/layout/PageTransition';

const HIDDEN_PREFIXES = ['/workspace-8df75bdc2a', '/sign', '/client-agreement'];

export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const hideChrome = HIDDEN_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix + '/'));

  if (hideChrome) return <>{children}</>;

  return (
    <>
      <Navbar />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </>
  );
}
