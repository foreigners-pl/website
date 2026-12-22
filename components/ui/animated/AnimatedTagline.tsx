'use client';

import { motion } from 'motion/react';

export default function AnimatedTagline() {
  return (
    <div className="text-left mb-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-section-title text-gray-900"
      >
        {/* Row 1 */}
        <span className="block">
          The only{' '}
          <span className="text-primary italic">one-stop-shop</span>
          {' '}for
        </span>
        {/* Row 2 */}
        <span className="block">
          foreigners in Poland.
        </span>
      </motion.h2>
    </div>
  );
}
