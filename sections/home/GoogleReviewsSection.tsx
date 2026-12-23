'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Container from '@/components/layout/Container';
import { FadeIn, GlassBlob } from '@/components/ui/animated';

const reviews = [
  {
    name: 'Ahnaf Habib',
    text: "I initially found them through social media and through word of mouth from friends. I had a very particular legal problem that most lawyers did not want to handle, or did not have much of an opinion about. Even though it was novel, Foreigners.pl was willing to try their hand at it. They combed through as many solutions as they could, even those unconventional. They were very accommodating.",
  },
  {
    name: 'Sebastian',
    text: "Foreigners.pl helped me with my TRC rejection appeal, my nostrification, and I'm planning to work with them again on my next TRC application. Their team was responsive, clear about each step, and handled the paperwork and deadlines carefully.",
  },
  {
    name: 'Arjun os',
    text: "I'm really happy with the experience I had with Foreigners.pl. They helped me throughout my TRC process and made everything so much easier than I expected. Everyone was friendly, supportive, and always willing to help whenever I had questions or needed assistance.",
  },
  {
    name: 'Ashique Abuz',
    text: "Fantastic experience! The communication was seamless from start to finish, and they handled everything perfectly. It's rare to find a company this reliable-highly recommended!",
  },
  {
    name: 'Mustapha Alao',
    text: "My experience with your company is top-notch after been refused entry in Spain and thought I won't be able to get Schengen visa again, your company gave me the best solution that works. So happy finally got a new visa and able to travel again. You're the best!",
  },
  {
    name: 'Marina Marashdeh',
    text: 'I have a very pleasant experience with Foreigners.pl. The customer service is excellent, and communication with the lawyers is outstanding. They are incredibly supportive, patient with inquiries, and always responsive. I highly recommend their services.',
  },
  {
    name: 'Saurav',
    text: 'Provides a truly exceptional experience. The speed of service is remarkable, ensuring a swift and efficient process. Transparency is clearly valued, making interactions straightforward and understandable. Their quality shines through in every aspect.',
  },
  {
    name: 'Abhay Patil',
    text: 'Really recommend this consulting firm for Migration services as do provide professional and tailored services, especially Damian is proactive and quick reply to each a every concern 😊',
  },
  {
    name: 'DCStudioDev',
    text: "very fast responses, helped me both with trc and driver's license conversion, didnt have to go to any other companies",
  },
];

const googleReviewsUrl = "https://www.google.com/search?sca_esv=8712aa7b0522de6e&sxsrf=ANbL-n4vqz9FwROWTbKKB_hFfhPRzM_qag:1781869379105&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOR6Gj5R2VSMrnaJ-20RtCSYqe3OdvUh6gLA1nb3zAn-SwQrJHFChX-626o5uKCYKJbybMcDBPNwqz-h8ntPh6YF-dZmB&q=Foreigners.pl+Reviews&sa=X&ved=2ahUKEwjxsILbnJOVAxUb87sIHXgHKosQ0bkNegQIMhAF&biw=1745&bih=828&dpr=1.1";
const carouselId = "google-review-carousel";

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 1).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export default function GoogleReviewsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [selected, setSelected] = useState<(typeof reviews)[number] | null>(null);

  useEffect(() => {
    const node = carouselRef.current;
    if (!node) return;
    const measure = () => {
      const start = node.scrollLeft <= 2;
      const end = node.scrollLeft >= node.scrollWidth - node.clientWidth - 2;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      node.removeEventListener('scroll', measure);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  function move(delta: number | 'start' | 'end') {
    const node = carouselRef.current;
    if (!node) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    if (delta === 'start' || delta === 'end') {
      node.scrollTo({ left: delta === 'start' ? 0 : node.scrollWidth, behavior });
      return;
    }
    const card = node.querySelector<HTMLElement>('[data-review-card]');
    if (card) node.scrollBy({ left: delta * (card.offsetWidth + 20), behavior });
  }

  function onCarouselKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const movement = { ArrowLeft: -1, ArrowRight: 1, Home: 'start', End: 'end' } as const;
    const delta = movement[event.key as keyof typeof movement];
    if (delta === undefined) return;
    event.preventDefault();
    move(delta);
  }

  const controlClass = 'grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-700 transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-35 disabled:hover:border-gray-200 disabled:hover:text-gray-700';
  return (
    <>
      {/* Decorative blobs */}
      <GlassBlob color="#fdeee7" size={480} top="6%" left="-8%" delay={0} duration={24} blur={40} opacity={0.35} />
      <GlassBlob color="#fce4d6" size={420} bottom="8%" right="-6%" delay={2} duration={28} blur={35} opacity={0.3} />

      <Container className="relative z-10">
        <FadeIn>
          <div className="mb-10 pt-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                  Verified by <span className="text-primary italic">Google.</span>
                </h3>

                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-display text-4xl text-gray-900 leading-none mb-2">Excellent</p>
                    <div className="flex text-amber-400 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-600">Based on <span className="font-semibold text-gray-900">{reviews.length} reviews</span></p>
                  </div>
                  <p className="text-4xl tracking-wide" aria-label="Google wordmark">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 lg:items-end">
                <a
                  href={googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] px-8 py-4 text-base font-semibold text-white shadow-md transition-all hover:brightness-95 hover:shadow-lg"
                >
                  See on Google
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mb-4 flex justify-end gap-2" aria-label="Review navigation">
            <button type="button" aria-label="Previous review" aria-controls={carouselId} disabled={edges.start} onClick={() => move(-1)} className={controlClass}>
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m14 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" aria-label="Next review" aria-controls={carouselId} disabled={edges.end} onClick={() => move(1)} className={controlClass}>
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m10 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <div id={carouselId} ref={carouselRef} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Google reviews" onKeyDown={onCarouselKey} className="snap-x snap-mandatory overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <ul className="flex min-w-max items-stretch gap-5">
              {reviews.map((review, index) => (
                <li key={review.name} data-review-card className="snap-start flex w-[min(330px,calc(100vw-3rem))] flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-base font-semibold text-primary" aria-hidden="true">
                      {getInitials(review.name)}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 leading-tight">{review.name}</h3>
                  </div>

                  <div className="mb-4 flex text-amber-400" aria-label="5 out of 5 stars" role="img">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} aria-hidden="true" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>

                  <p className="line-clamp-4 min-h-[6.5rem] text-base leading-relaxed text-gray-700">{review.text}</p>
                  <div className="mt-3 flex min-h-11 items-center justify-between gap-2">
                    {review.text.length > 108 ? (
                      <button type="button" aria-haspopup="dialog" aria-label={'Read more from ' + review.name} onClick={(event) => {
                        openerRef.current = event.currentTarget;
                        setSelected(review);
                      }} className="min-h-11 rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        Read more
                      </button>
                    ) : <span />}
                    <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" aria-label={'See Google reviews, card ' + (index + 1) + ', opens in a new tab'} className="grid h-11 w-11 place-items-center rounded-full text-gray-500 hover:bg-gray-50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                      <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M13 5h6v6m0-6-9 9m8 0v5H5V6h5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
        <dialog ref={dialogRef} aria-labelledby="full-review-name" onClose={() => {
          setSelected(null);
          openerRef.current?.focus({ preventScroll: true });
        }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-3xl border border-gray-200 bg-white p-6 shadow-xl backdrop:bg-gray-900/45 sm:p-8">
          {selected && (
            <>
              <div className="mb-5 flex items-start justify-between gap-4">
                <h3 id="full-review-name" className="text-xl font-semibold text-gray-900">{selected.name}</h3>
                <form method="dialog">
                  <button type="submit" aria-label="Close review" className={controlClass}><span aria-hidden="true" className="text-xl">×</span></button>
                </form>
              </div>
              <blockquote className="text-base leading-relaxed text-gray-700">{selected.text}</blockquote>
            </>
          )}
        </dialog>
      </Container>
    </>
  );
}
