import Section from '@/components/layout/Section';
import Container from '@/components/layout/Container';
import { FadeIn } from '@/components/ui/animated';
import { theme } from '@/lib/theme';
import CountUp from '@/components/ui/animated/CountUp';
import { CLIENT_COUNT } from '@/lib/content/shared/client-stats';

interface TrustSectionProps {
  heading: string;
  subheading: string;
  description: string;
}

export default function TrustSection({ heading, subheading, description }: TrustSectionProps) {
  return (
    <Section>
      <Container>
        <div className="space-y-8">
          {/* Heading */}
          <FadeIn direction="up" delay={0.1}>
            <h2 className={`${theme.fontSize['3xl']} md:${theme.fontSize['4xl']} ${theme.fontWeight.bold} text-gray-900 max-w-3xl`}>
              {heading}
              <br />
              {subheading}
            </h2>
          </FadeIn>

          {/* Description */}
          <FadeIn direction="up" delay={0.2}>
            <p className={`${theme.fontSize.lg} text-gray-600 leading-relaxed max-w-4xl`}>
              {description}
            </p>
          </FadeIn>
        </div>
      </Container>

      {/* Stats Banner */}
      <div className="bg-primary mt-16">
        <Container>
          <FadeIn direction="up" delay={0.3}>
            <div className="py-12">
              <p className={`${theme.fontSize['2xl']} md:${theme.fontSize['3xl']} ${theme.fontWeight.bold} text-white`}>
                Trusted by <span className={`${theme.fontSize['3xl']} md:${theme.fontSize['4xl']}`}><CountUp value={CLIENT_COUNT} duration={3000} delay={250} /></span> clients across all our services.
              </p>
            </div>
          </FadeIn>
        </Container>
      </div>
    </Section>
  );
}
