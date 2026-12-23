import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import CategoryNav from '@/components/blog/CategoryNav';
import CategoryCTA from '@/components/blog/CategoryCTA';
import { BlogPostContent, RelatedPostsSection } from '@/sections/blog';
import { getSupabaseAdmin } from '@/lib/supabase';
import { BlogPost, employerEditorialCover } from '@/lib/blog';
import { getActiveBlogCategories } from '@/lib/blog-categories';
import { SITE, organizationReference, jsonLd, breadcrumbs, publicDate, publicImage } from '@/lib/structured-data';

const updatedGuideSlugs: Record<string, string> = {
  "poland-work-permit-guide-foreign-employees-2025": "poland-work-permit-guide-2027",
  "poland-family-reunification-requirements-bring-your-family-to-poland": "poland-family-reunification-guide-2027",
  "poland-trc-processing-time": "poland-trc-after-application-2027",
  "how-to-get-permanent-residency-in-poland-step-by-step": "poland-permanent-residence-eligibility-2027"
};

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const supabase = getSupabaseAdmin();
  
  const { data, error } = await supabase
    .from('blog_posts')
    .select(`
      *,
      category:blog_categories(id, name, slug, sort_order),
      categories:blog_post_categories(
        category:blog_categories(id, name, slug, sort_order)
      )
    `)
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }

  return data;
}

async function getRelatedPosts(categoryId: string | null, currentSlug: string): Promise<BlogPost[]> {
  const supabase = getSupabaseAdmin();
  
  let query = supabase
    .from('blog_posts')
    .select(`
      *,
      category:blog_categories(id, name, slug),
      categories:blog_post_categories(
        category:blog_categories(id, name, slug)
      )
    `)
    .eq('status', 'published')
    .neq('slug', currentSlug)
    .order('published_at', { ascending: false })
    .limit(3);

  if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching related posts:', error);
    return [];
  }

  return data || [];
}

async function getCategories() {
  return (await getActiveBlogCategories()).categories;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: 'Post Not Found | FOREIGNERS.pl',
    };
  }

  const image = post.featured_image || employerEditorialCover(post.slug) || '/branding/logo.png';

  return {
    title: post.meta_title || `${post.title} | FOREIGNERS.pl Blog`,
    description: post.meta_description || post.excerpt || undefined,
    alternates: { canonical: `/blog/${encodeURIComponent(post.slug)}` },
    keywords: post.focus_keyword ? [post.focus_keyword] : undefined,
    openGraph: {
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt || undefined,
      url: SITE + '/blog/' + encodeURIComponent(post.slug),
      images: [image],
      type: 'article',
      publishedTime: post.published_at || undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const [relatedPosts, categories, newerGuide] = await Promise.all([
    getRelatedPosts(post.category?.id || null, slug),
    getCategories(),
    updatedGuideSlugs[slug] ? getBlogPost(updatedGuideSlugs[slug]) : Promise.resolve(null)
  ]);

  // The query returns a join row for each selected category.
  type CtaCategory = NonNullable<BlogPost['category']>;
  const joinedCategories = post.categories as unknown as { category: CtaCategory | null }[] | undefined;
  const sidebarCategories = (joinedCategories?.length
    ? joinedCategories.map(({ category }) => category)
    : [post.category])
    .filter((category): category is CtaCategory => Boolean(category && category.slug !== 'news'));

  // Preserve article content and publication dates; correct only the service CTA.
  const employerWorkPermitGuide = ['poland-work-permit-guide-foreign-employees-2025', 'poland-work-permit-guide-2027'].includes(slug);
  const employerOnlyCopy = 'Foreigners.pl offers standalone work permit assistance to employers only. We do not arrange jobs or accept individual work permit requests. Employers can contact our company team.';
  let displayContent = post.content;
  if (typeof displayContent === 'string') {
    if (slug === 'poland-work-permit-guide-foreign-employees-2025') {
      displayContent = displayContent.replace('If you want expert assistance, foreigners.pl helps both employers and employees prepare complete, compliant applications.', employerOnlyCopy);
    } else if (slug === 'poland-work-permit-guide-2027') {
      displayContent = displayContent.replace('We can help you understand which route fits your circumstances, check documentation and support the application process. Contact our team for an individual assessment.', employerOnlyCopy);
    } else if (slug === 'poland-trc-processing-time') {
      displayContent = displayContent.replaceAll('https://eli.sejm.gov.pl/eli/DU/2025/1794/ogl', 'https://eli.gov.pl/eli/DU/2025/1794');
    }
  }

  const pageUrl = SITE + '/blog/' + encodeURIComponent(post.slug);
  const image = publicImage(post.featured_image || employerEditorialCover(post.slug));
  const published = publicDate(post.published_at);
  // These two guides received verified editorial corrections on 22 December 2026.
  const revised = ['poland-trc-processing-time', 'how-to-get-permanent-residency-in-poland-step-by-step'].includes(post.slug);
  const article = {
    '@type': 'BlogPosting',
    '@id': pageUrl + '#article',
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    headline: post.title,
    description: post.excerpt || post.meta_description || undefined,
    author: organizationReference,
    publisher: organizationReference,
    datePublished: published,
    ...(revised ? { dateModified: publicDate(post.updated_at) } : {}),
    ...(image ? { image } : {}),
    inLanguage: 'en',
  };
  const structured = { '@context': 'https://schema.org', '@graph': [
    article,
    breadcrumbs([{ name: 'Home', item: SITE + '/' }, { name: 'Blog', item: SITE + '/blog' }, { name: post.title, item: pageUrl }]),
  ] };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <main className="bg-gray-50 min-h-screen">
        <Section className="py-12">
          <Container>
            <CategoryNav 
              categories={categories} 
              currentCategory={post.category?.id}
            />

            {/* Keep the article and consultation rail inside the container so laptop widths never overflow. */}
            <div className="mx-auto grid max-w-6xl gap-8 xl:grid-cols-[minmax(0,1fr)_16rem] xl:items-start">
            <div className="min-w-0">
              {newerGuide && (
                <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
                  <p className="font-semibold text-gray-900 mb-2">Looking for the current guidance?</p>
                  <a href={`/blog/${encodeURIComponent(newerGuide.slug)}`} className="font-semibold text-primary hover:underline">Read the 2027 guide: {newerGuide.title} →</a>
                </div>
              )}
              <BlogPostContent post={displayContent === post.content ? post : { ...post, content: displayContent }} />
              {(slug === 'poland-trc-processing-time' || slug === 'poland-work-permit-guide-foreign-employees-2025' || slug === 'poland-family-reunification-requirements-bring-your-family-to-poland') && (
                <div className="my-8 rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="font-display text-2xl text-navy">Need help with your TRC application?</h2>
                  <p className="mt-2 text-gray-600">Learn about Foreigners.pl's residence permit assistance and get a quote for your situation.</p>
                  <a href="/services/immigration/trc" className="mt-4 inline-block font-semibold text-primary hover:underline">Explore TRC assistance in Poland →</a>
                  {(slug === 'poland-work-permit-guide-foreign-employees-2025' || slug === 'poland-trc-processing-time') && <a href="/services/immigration/trc-work-checklist" className="mt-3 block font-semibold text-primary hover:underline">Applying based on employment? View our work-based TRC MOS checklist →</a>}
                  {slug === 'poland-trc-processing-time' && <a href="/services/immigration/trc-takeover" className="mt-3 block font-semibold text-primary hover:underline">Already applied? Explore TRC takeover and delayed-case support →</a>}
                </div>
              )}
              {['poland-work-permit-guide-foreign-employees-2025','poland-work-permit-guide-2027','poland-trc-processing-time','poland-trc-after-application-2027'].includes(slug) && (
                <aside className="my-8 rounded-2xl border border-gray-200 bg-white p-6" aria-label="Employer resources">
                  <h2 className="font-display text-2xl text-navy">Hiring or supporting foreign employees?</h2>
                  <p className="mt-2 text-gray-600">For employers and HR teams rather than individual applicants, we have a separate guide and company assistance for immigration paperwork.</p>
                  <a href="/companies" className="mt-4 block font-semibold text-primary hover:underline">Immigration services for employers →</a>
                  <a href="/blog/hiring-foreign-employees-poland-2027-hr-checklist" className="mt-3 block font-semibold text-primary hover:underline">2027 hiring checklist for HR →</a>
                  {slug.startsWith('poland-work-permit-') ? <a href="/companies/work-permits" className="mt-3 block font-semibold text-primary hover:underline">Employer work permit assistance →</a> : <a href="/companies/employee-residence-permits" className="mt-3 block font-semibold text-primary hover:underline">Employee residence permit assistance →</a>}
                </aside>
              )}
              {slug === 'hiring-foreign-employees-poland-2027-hr-checklist' && (
                <aside className="my-8 rounded-2xl border border-gray-200 bg-white p-6" aria-label="Related HR checklists">
                  <h2 className="font-display text-2xl text-navy">More employer guides</h2>
                  <ul className="mt-4 space-y-3"><li><a href="/blog/work-permit-vs-trc-poland-employer-guide-2027" className="font-semibold text-primary hover:underline">Work permit vs. TRC →</a></li><li><a href="/blog/foreign-employee-job-changes-poland-2027" className="font-semibold text-primary hover:underline">Changes to jobs and contracts →</a></li><li><a href="/blog/employee-work-visa-poland-hr-prearrival-2027" className="font-semibold text-primary hover:underline">Employee visa: pre-arrival checklist →</a></li><li><a href="/blog/foreign-employee-permit-renewal-calendar-hr-2027" className="font-semibold text-primary hover:underline">HR renewal calendar →</a></li><li><a href="/blog/employer-documents-foreign-workers-poland-2027" className="font-semibold text-primary hover:underline">Employer documentation checklist →</a></li></ul>
                </aside>
              )}
              <RelatedPostsSection posts={relatedPosts} />
            </div>
              {sidebarCategories.length > 0 && (
                <aside aria-label="Related services" className="min-w-0 space-y-4 xl:sticky xl:top-24">
                  {employerWorkPermitGuide
                    ? <CategoryCTA category={{ id: 'work-permit-employers', name: 'For Companies', slug: 'companies' }} />
                    : sidebarCategories.map((category) => (
                        <CategoryCTA key={category.id} category={category} />
                      ))}
                </aside>
              )}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}