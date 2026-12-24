import type { MetadataRoute } from 'next';
import { getSupabaseAdmin } from '@/lib/supabase';

const SITE = 'https://foreigners.pl';
const publicPaths = [
  '/', '/contact', '/services/immigration', '/services/driving', '/services/business',
  '/services/language', '/services/studies', '/services/immigration/trc', '/services/immigration/trc-takeover', '/services/immigration/trc-work-checklist', '/services/immigration/trc-katowice', '/services/immigration/trc-warsaw', '/companies', '/pl/dla-firm', '/pl/karta-pobytu', '/pl/dla-firm/zezwolenia-na-prace', '/pl/dla-firm/karty-pobytu-pracownikow', '/pl/dla-firm/wizy-pracownicze', '/pl/dla-firm/legalnosc-zatrudnienia',  '/companies/work-permits', '/companies/employee-residence-permits', '/companies/visa-support', '/companies/immigration-compliance',
  '/blog', '/documents', '/faq', '/license-exchange', '/privacy-policy',
  '/terms-of-service',
];

// Add dates only when a substantive public change is known and released.
// Keep unverified dates absent; deployment or crawl times are not content updates.
const confirmedStaticLastmod: Record<string,string> = {
  '/pl/dla-firm': '2026-12-23',
  '/pl/dla-firm/zezwolenia-na-prace': '2026-12-23',
  '/pl/dla-firm/karty-pobytu-pracownikow': '2026-12-23',
  '/pl/dla-firm/wizy-pracownicze': '2026-12-23',
  '/pl/dla-firm/legalnosc-zatrudnienia': '2026-12-23',
};

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = getSupabaseAdmin();
  const entries: MetadataRoute.Sitemap = publicPaths.map((path) => ({ url: SITE + path, ...(confirmedStaticLastmod[path] ? {lastModified:confirmedStaticLastmod[path]} : {}) }));
  const categorySlugs = new Set<string>();
  const pageSize = 500;

  // Include only published posts and categories that actually list a published post.
  // Match the existing category page's blog_post_categories join.
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('slug,updated_at,published_at,categories:blog_post_categories(category:blog_categories(slug))')
      .eq('status', 'published')
      .order('id')
      .range(offset, offset + pageSize - 1);

    if (error) throw new Error('Failed to generate public blog sitemap');
    const posts = data ?? [];
    for (const post of posts) {
      if (!post.slug) continue;
      entries.push({
        url: SITE + '/blog/' + encodeURIComponent(post.slug),
        lastModified: post.updated_at || post.published_at || undefined,
      });
      for (const item of post.categories ?? []) {
        // Supabase relationship typings can differ for a to-one relation.
        const categories = Array.isArray(item.category) ? item.category : [item.category];
        for (const category of categories) {
          if (category?.slug) categorySlugs.add(category.slug);
        }
      }
    }
    if (posts.length < pageSize) break;
  }

  for (const slug of [...categorySlugs].sort()) {
    entries.push({ url: SITE + '/blog/category/' + encodeURIComponent(slug) });
  }
  return entries;
}
