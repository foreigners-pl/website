import dynamic from 'next/dynamic';
import HeroSection from '@/sections/home/HeroSection';
import ServicesSection from '@/sections/home/ServicesSection';
import MidCtaSection from '@/sections/home/MidCtaSection';

const OfficesSection = dynamic(() => import('@/sections/home/OfficesSection'));
const GoogleReviewsSection = dynamic(() => import('@/sections/home/GoogleReviewsSection'));
const InstagramSection = dynamic(() => import('@/sections/home/InstagramSection'));
const PartnersSection = dynamic(() => import('@/sections/home/PartnersSection'));
const TeamSection = dynamic(() => import('@/sections/home/TeamSection'));
import Section from '@/components/layout/Section';
import Container from '@/components/layout/Container';
import { HomeReveal } from '@/components/ui/animated/HomeReveal';
import { HomeScrollMotion } from '@/components/ui/animated/HomeScrollMotion';

function TrustSection() {
  return (
    <Section id="reviews-section" className="bg-gray-50 relative overflow-hidden py-20">
      {/* Unified Header - Left aligned */}
      <Container className="relative z-10">
        <HomeReveal>
          <div className="text-left mb-20 pt-8">
            <h2 className="font-display text-section-title font-semibold text-gray-900">
              Why people <span className="text-primary italic">trust us</span>
            </h2>
          </div>
        </HomeReveal>
      </Container>

      {/* Google Reviews */}
      <div className="relative z-10 mb-24">
        <GoogleReviewsSection />
      </div>

      {/* Instagram */}
      <div className="relative z-10 mb-24">
        <InstagramSection />
      </div>

      {/* Our Team */}
      <div className="relative z-10">
        <TeamSection />
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>

      <main className="relative min-h-screen" data-home-scroll-motion>
        <HomeScrollMotion />
        <HeroSection />
        <ServicesSection />
        <MidCtaSection />
        <OfficesSection />
        <TrustSection />
        <PartnersSection />
      </main>
    </>
  );
}



