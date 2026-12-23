'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks';

interface ScaleInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  scale?: number;
}

export function ScaleIn({ 
  children, 
  delay = 0, 
  duration = 0.2,
  className = '',
  scale = 0.99
}: ScaleInProps) {
  const { ref, isInView } = useScrollAnimation();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0.96, scale: Math.max(scale, 0.99) }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: reducedMotion ? 0 : Math.max(0.15, Math.min(duration, 0.25)),
        delay: reducedMotion ? 0 : Math.min(delay, 0.035),
        ease: [0.4, 0, 0.2, 1],
      }}
      className={`fpl-scroll-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default ScaleIn;

