'use client';

import { useState, useEffect } from 'react';

/**
 * Hook to track scroll position
 * Useful for sticky headers, scroll animations, etc.
 */
export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const currentScrollY = window.scrollY;
        setScrollY(currentScrollY);
        setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
        lastScrollY = currentScrollY;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return { scrollY, scrollDirection, isScrolled: scrollY > 0 };
}
