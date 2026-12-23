'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function AnimatedTagline() {
  const reducedMotion = useReducedMotion();
  return (
    <div className="text-left mb-8">
      <motion.h2
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
        className="font-display text-section-title text-gray-900"
      >
        <span className="block">End-to-end</span>
        <span className="block text-primary italic">legal &amp; relocation</span>
        <span className="block">support in Poland.</span>
      </motion.h2>
    </div>
  );
}
