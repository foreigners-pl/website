'use client';

import { useEffect } from 'react';

const SELECTOR = '[data-home-reveal]';

export function HomeScrollMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (!elements.length) return;

    if (preference.matches || !('IntersectionObserver' in window)) {
      for (const element of elements) {
        element.classList.remove('fpl-reveal-pending');
        element.classList.add('fpl-reveal-in');
      }
      return;
    }

    const reveal = (element: HTMLElement) => {
      if (element.classList.contains('fpl-reveal-in')) return;
      const order = Number(element.dataset.homeReveal) || 0;
      element.style.transitionDelay = `${Math.min(order * 70, 210)}ms`;
      element.classList.remove('fpl-reveal-pending');
      element.classList.add('fpl-reveal-in');
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        reveal(element);
        observer.unobserve(element);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    for (const element of elements) {
      const rect = element.getBoundingClientRect();
      const alreadySeen = rect.bottom < 80 || (rect.top < window.innerHeight * 0.92 && rect.bottom > 0);
      if (alreadySeen) {
        element.classList.add('fpl-reveal-in');
        continue;
      }
      element.classList.add('fpl-reveal-pending');
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
