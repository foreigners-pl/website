import type { Metadata } from 'next';
import Home from './HomePageContent';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <Home />;
}
