'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import HeroQuestionnaire from '@/components/ui/HeroQuestionnaire';
import { GlassBlob } from '@/components/ui/animated';
import { theme } from '@/lib/theme';

const taglines = [
  "Don't risk delays or rejections. Our legal team can prepare everything for you, correctly and stress-free.",
  "A small error in these forms can cause big problems later. Choose the safe option - we prepare everything for you.",
  "Feeling lost? You're not alone. Thousands of foreigners trust us to prepare their documents - let us help you too."
];

export default function DocumentsHeroSection() {
  const [currentTagline, setCurrentTagline] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  return (
    <Section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-red-50/30 pt-32 pb-16">
      {/* Glass Blobs */}
      <GlassBlob color="#fdeee7" size={500} top="10%" left="-12%" delay={0} duration={28} blur={12} opacity={0.85} />
      <GlassBlob color="#fce4d6" size={400} top="5%" right="8%" delay={1.5} duration={32} blur={10} opacity={0.8} />
      <GlassBlob color="#fdd5c4" size={350} bottom="5%" right="-10%" delay={3} duration={26} blur={8} opacity={0.75} />
      <GlassBlob color="#fcc9b3" size={300} bottom="15%" left="12%" delay={2} duration={30} blur={8} opacity={0.7} />

      {/* Gradient fade to white at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-[5]" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Title and Rotating Tagline */}
          <div className="space-y-6 lg:pr-8">
            <div>
              <h1 className={`fpl-hero-headline ${theme.fontSize['4xl']} md:${theme.fontSize['5xl']} ${theme.fontWeight.bold} text-gray-900`}>
                Documents to download
              </h1>
            </div>

            <div className="relative min-h-[100px]">
              <AnimatePresence initial={false} mode="sync">
                <motion.p
                  key={currentTagline}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18 }}
                  className={`${theme.fontSize.lg} text-gray-600 leading-relaxed absolute inset-0`}
                >
                  {taglines[reducedMotion ? 0 : currentTagline]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="#current-immigration-resources"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-navy hover:bg-navy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Immigration resources
                </a>
                <a 
                  href="#business-registration"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Business Registration
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Full Questionnaire Flow */}
          <div>
            <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
              <HeroQuestionnaire headingLevel={2} reviewBeforeWhatsApp />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}