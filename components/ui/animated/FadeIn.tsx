'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function FadeIn({ 
  children, 
  delay = 0, 
  duration = 0.2,
  className = '',
  direction = 'up'
}: FadeInProps) {
  const { ref, isInView } = useScrollAnimation();
  const reducedMotion = useReducedMotion();

  const directions = {
    up: { y: 8 },
    down: { y: -8 },
    left: { x: 8 },
    right: { x: -8 },
    none: {},
  };

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0.96, ...directions[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{
        duration: reducedMotion ? 0 : Math.max(0.15, Math.min(duration, 0.25)),
        delay: reducedMotion ? 0 : Math.min(delay, 0.035),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fpl-scroll-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default FadeIn;

