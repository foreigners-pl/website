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
import { BlogPost } from '@/lib/blog';
import { SITE, organizationReference, jsonLd, breadcrumbs, publicDate, publicImage } from '@/lib/structured-data';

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
  const supabase = getSupabaseAdmin();
  
  const { data } = await supabase
    .from('blog_categories')
    .select('*')
    .order('sort_order');

  return data || [];
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: 'Post Not Found | FOREIGNERS.pl',
    };
  }

  return {
    title: post.meta_title || `${post.title} | FOREIGNERS.pl Blog`,
    description: post.meta_description || post.excerpt || undefined,
    alternates: { canonical: `/blog/${encodeURIComponent(post.slug)}` },
    keywords: post.focus_keyword ? [post.focus_keyword] : undefined,
    openGraph: {
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt || undefined,
      images: post.featured_image ? [post.featured_image] : undefined,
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

  const [relatedPosts, categories] = await Promise.all([
    getRelatedPosts(post.category?.id || null, slug),
    getCategories()
  ]);

  const pageUrl = SITE + '/blog/' + encodeURIComponent(post.slug);
  const image = publicImage(post.featured_image);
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
      <div className="bg-gray-50 min-h-screen">
        <Section className="py-12">
          <Container>
            <CategoryNav 
              categories={categories} 
              currentCategory={post.category?.id}
            />

            {/* Main Content - Centered, unaffected by sidebar */}
            <div className="max-w-4xl mx-auto relative">
              <BlogPostContent post={post} />
              {(slug === 'poland-trc-processing-time' || slug === 'poland-work-permit-guide-foreign-employees-2025' || slug === 'poland-family-reunification-requirements-bring-your-family-to-poland') && (
                <div className="my-8 rounded-2xl border border-gray-200 bg-white p-6">
                  <h2 className="font-display text-2xl text-navy">Need help with your TRC application?</h2>
                  <p className="mt-2 text-gray-600">Learn about Foreigners.pl's residence permit assistance and get a quote for your situation.</p>
                  <a href="/services/immigration/trc" className="mt-4 inline-block font-semibold text-primary hover:underline">Explore TRC assistance in Poland →</a>
                  {(slug === 'poland-work-permit-guide-foreign-employees-2025' || slug === 'poland-trc-processing-time') && <a href="/services/immigration/trc-work-checklist" className="mt-3 block font-semibold text-primary hover:underline">Applying based on employment? View our work-based TRC MOS checklist →</a>}
                  {slug === 'poland-trc-processing-time' && <a href="/services/immigration/trc-takeover" className="mt-3 block font-semibold text-primary hover:underline">Already applied? Explore TRC takeover and delayed-case support →</a>}
                </div>
              )}
              <RelatedPostsSection posts={relatedPosts} />
              
              {/* Sticky Sidebar - Absolute positioned to the right of content */}
              <aside className="hidden xl:block absolute left-full ml-8 top-0 w-72">
                <div className="sticky top-24 space-y-4">
                  {post.categories && post.categories.length > 0 ? (
                    post.categories
                      .filter((cat: any) => cat.category.slug !== 'news')
                      .map((cat: any) => (
                        <CategoryCTA key={cat.category.id} category={cat.category} />
                      ))
                  ) : post.category && post.category.slug !== 'news' && (
                    <CategoryCTA category={post.category} />
                  )}
                </div>
              </aside>
            </div>
          </Container>
        </Section>
      </div>
      <Footer />
    </>
  );
}