'use client';

import { useState, useEffect } from 'react';

/**
 * Track whether the page has scrolled, without re-rendering on every frame.
 */
export function useScrollPosition() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const next = window.scrollY > 0;
      setIsScrolled((current) => (current === next ? current : next));
    };
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return { scrollY: 0, scrollDirection: 'up' as const, isScrolled };
}
