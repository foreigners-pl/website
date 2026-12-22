import type { Metadata } from 'next';
import Home from './HomePageContent';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  verification: { google: '6VHCk6oGQi-1T3uOSupyBRI920WP_XF4BrHL0IiqfuA' },
};

export default function HomePage() {
  return <Home />;
}
