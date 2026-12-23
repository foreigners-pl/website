import type { Metadata } from 'next';

export function pageSocialMetadata(path: string, title: string, description: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  const images = ['/branding/logo.png'];
  return {
    openGraph: { title, description, url: path, images, type: 'website', locale: 'en_US', siteName: 'FOREIGNERS.pl' },
    twitter: { title, description, images, card: 'summary_large_image' },
  };
}
