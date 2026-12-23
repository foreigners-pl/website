import Container from '@/components/layout/Container';
import { FadeIn, GlassBlob } from '@/components/ui/animated';
import { HomeReveal } from '@/components/ui/animated/HomeReveal';
import { getInstagramPosts } from '@/lib/instagram/read';
import { InstagramCard } from './InstagramCard';

type InstagramPost = {
  id: string;
  caption: string;
  mediaUrl: string;
  postUrl: string;
};

const POSTS: InstagramPost[] = [
  {
    id: '1',
    caption: 'If your TRC feels stuck... it probably is. Delays are not random — they are warnings that something in your file needs attention.',
    mediaUrl: '/instagram/post1.png',
    postUrl: 'https://www.instagram.com/p/DRu_OmGAl__/',
  },
  {
    id: '2',
    caption: 'You do not have to move your life to move your company. Base your business in Poland and keep living exactly where you are.',
    mediaUrl: '/instagram/post2.png',
    postUrl: 'https://www.instagram.com/p/DRZ-1eYghjP/',
  },
  {
    id: '4',
    caption: 'Changed jobs in Poland? Many foreigners do not know that changing your employer can require notifying the immigration office.',
    mediaUrl: '/instagram/post4.png',
    postUrl: 'https://www.instagram.com/p/DZATW8GCgIV/',
  },
  {
    id: '5',
    caption: 'What happens after you apply for your TRC? Submit docs → Biometrics & stamp → Waiting period → Collect card.',
    mediaUrl: '/instagram/post5.png',
    postUrl: 'https://www.instagram.com/p/DXFQTsiAvfL/',
  },
  {
    id: '6',
    caption: '3 reasons your TRC application in Poland gets rejected — and how to avoid them before you submit.',
    mediaUrl: '/instagram/post6.png',
    postUrl: 'https://www.instagram.com/p/DY69GOkCehO/',
  },
];

export default async function InstagramSection() {
  const synced = await getInstagramPosts();
  const visiblePosts = synced.length ? synced : POSTS.slice(0, 6);

  return (
    <>
      {/* Decorative blobs */}
      <GlassBlob color="#fdeee7" size={420} top="0%" left="-6%" delay={0} duration={24} blur={32} opacity={0.25} />
      <GlassBlob color="#fce4d6" size={380} bottom="5%" right="-8%" delay={2} duration={28} blur={30} opacity={0.2} />

      <Container className="relative z-10 pt-16">
        <HomeReveal>
          <div className="mb-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
                  From our <span className="text-primary italic">Instagram.</span>
                </h3>
                <p className="text-body-large text-gray-600 max-w-2xl">
                  Tips, news, and real stories from foreigners building their lives in Poland.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:items-end">
                <a
                  href="https://www.instagram.com/foreigners.pl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-base font-semibold text-gray-800 shadow-sm transition-all hover:shadow-md"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37a4 4 0 1 1-7.75 1.27 4 4 0 0 1 7.75-1.27z" />
                    <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
                  </svg>
                  @foreigners.pl
                </a>
              </div>
            </div>
          </div>
        </HomeReveal>

        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {visiblePosts.map((post) => (
              <InstagramCard key={post.id + post.mediaUrl} post={post} fallback={POSTS[visiblePosts.indexOf(post) % POSTS.length]} />
            ))}
          </div>
        </FadeIn>
      </Container>
    </>
  );
}
