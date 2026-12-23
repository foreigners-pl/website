import Link from 'next/link';
import Section from '@/components/layout/Section';
import Container from '@/components/layout/Container';
import { FadeIn } from '@/components/ui/animated';
import { midCtaContent } from '@/lib/content';

export default function MidCtaSection() {
  return (
    <Section id="mid-cta-section" className="relative overflow-hidden bg-navy !py-14 md:!py-16">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <FadeIn direction="up" delay={0.1}>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-red-200">For Companies</p>
          <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
            {midCtaContent.heading}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
            Work permits, employee residence cards, and HR compliance for employers hiring in Poland.
          </p>
        </FadeIn>
        <Link
          href={midCtaContent.buttonLink}
          prefetch
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-transform duration-200 hover:-translate-y-px active:scale-[0.98] motion-reduce:transform-none"
        >
          {midCtaContent.buttonText} <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </Section>
  );
}
