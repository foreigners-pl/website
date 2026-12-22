export const SITE = 'https://foreigners.pl';
export const ORGANIZATION_ID = SITE + '/#organization';
export const WEBSITE_ID = SITE + '/#website';

export const officialProfiles = {
  tiktok: 'https://www.tiktok.com/@foreigners.pl',
  instagram: 'https://www.instagram.com/foreigners.pl/',
  linkedin: 'https://www.linkedin.com/company/foreigners-pl/',
  youtube: 'https://www.youtube.com/@foreigners_pl',
} as const;

export const organizationReference = { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Foreigners.pl', url: SITE + '/' };

export const organization = {
  ...organizationReference,
  legalName: 'FOREIGNERS.PL Sp. z o.o.',
  description: 'Immigration, residence permit and related administrative and relocation assistance for foreigners in Poland.',
  logo: SITE + '/branding/logo.png',
  email: 'connect@foreigners.pl',
  telephone: '+48736286264',
  taxID: '6343044313',
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'KRS', value: '0001124675' },
    { '@type': 'PropertyValue', propertyID: 'REGON', value: '529550774' },
  ],
  address: { '@type': 'PostalAddress', streetAddress: 'ul. 3 Maja 31/4', addressLocality: 'Katowice', postalCode: '40-097', addressRegion: 'Śląskie', addressCountry: 'PL' },
  areaServed: { '@type': 'Country', name: 'Poland' },
  sameAs: Object.values(officialProfiles),
  location: [
    { '@type': 'Place', name: 'Foreigners.pl Katowice appointment office', url: SITE + '/services/immigration/trc-katowice', address: { '@type': 'PostalAddress', streetAddress: 'ul. 3 Maja 31/4', addressLocality: 'Katowice', postalCode: '40-097', addressRegion: 'Śląskie', addressCountry: 'PL' } },
    { '@type': 'Place', name: 'Foreigners.pl Warsaw appointment office', url: SITE + '/services/immigration/trc-warsaw', address: { '@type': 'PostalAddress', streetAddress: 'Al. Jerozolimskie 109', addressLocality: 'Warszawa', postalCode: '02-011', addressRegion: 'Mazowieckie', addressCountry: 'PL' } },
  ],
};

export const website = { '@type': 'WebSite', '@id': WEBSITE_ID, url: SITE + '/', name: 'Foreigners.pl', publisher: { '@id': ORGANIZATION_ID }, inLanguage: 'en' };

export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
export function breadcrumbs(items: Array<{ name: string; item: string }>) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index+1, ...item })) };
}
export function publicImage(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value, SITE);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined;
  } catch { return undefined; }
}
export function publicDate(value: string | null | undefined): string | undefined {
  if (!value || !Number.isFinite(Date.parse(value))) return undefined;
  return new Date(value).toISOString();
}
