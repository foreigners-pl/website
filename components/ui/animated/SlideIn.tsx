'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks';

interface SlideInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  direction?: 'left' | 'right' | 'up' | 'down';
  distance?: number;
}

export function SlideIn({ 
  children, 
  delay = 0, 
  duration = 0.2,
  className = '',
  direction = 'left',
  distance = 8
}: SlideInProps) {
  const { ref, isInView } = useScrollAnimation();
  const reducedMotion = useReducedMotion();

  const drift = Math.min(distance, 8);
  const directions = {
    left: { x: -drift },
    right: { x: drift },
    up: { y: -drift },
    down: { y: drift },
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

export default SlideIn;
