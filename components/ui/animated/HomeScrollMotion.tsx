'use client';

import { useEffect } from 'react';

const SELECTOR = '[data-home-scroll-motion] [data-home-reveal]';

export function HomeScrollMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || typeof Element.prototype.animate !== 'function') return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (!elements.length) return;

    let stop: (() => void) | undefined;
    const configure = () => {
      stop?.();
      stop = undefined;
      if (preference.matches) return;
      const origin = window.scrollY;
      let moved = false;
      const armed = new WeakMap<HTMLElement, boolean>();
      const playing = new Map<HTMLElement, Animation>();
      for (const element of elements) armed.set(element, true);

      const trackScroll = () => {
        if (Math.abs(window.scrollY - origin) >= 4) moved = true;
      };
      window.addEventListener('scroll', trackScroll, { passive: true });

      // Rearm only after an element has fully left the screen by a margin.
      const rearmObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) armed.set(entry.target as HTMLElement, true);
        }
      }, { rootMargin: '72px 0px' });

      const revealObserver = new IntersectionObserver((entries) => {
        trackScroll();
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (entry.intersectionRatio < 0.1 || !armed.get(element)) continue;
          armed.set(element, false);
          if (!moved || element.contains(document.activeElement)) continue;
          playing.get(element)?.cancel();
          const offset = 16;
          const order = Number(element.dataset.homeReveal) || 0;
          const animation = element.animate([
            { opacity: 0, transform: `translate3d(0,${offset}px,0)` },
            { opacity: 1, transform: 'translate3d(0,0,0)' },
          ], {
            duration: 300,
            delay: Math.min(order * 40, 120),
            easing: 'cubic-bezier(.18,.72,.27,1)',
            fill: 'both',
          });
          playing.set(element, animation);
          const clear = () => { if (playing.get(element) === animation) playing.delete(element); };
          animation.onfinish = clear;
          animation.oncancel = clear;
        }
      }, { threshold: [0.1] });

      const keepFocusedContentStill = (event: FocusEvent) => {
        if (!(event.target instanceof Element)) return;
        const element = event.target.closest<HTMLElement>(SELECTOR);
        if (element) {
          armed.set(element, false);
          playing.get(element)?.cancel();
        }
      };
      document.addEventListener('focusin', keepFocusedContentStill);
      for (const element of elements) {
        rearmObserver.observe(element);
        revealObserver.observe(element);
      }

      stop = () => {
        window.removeEventListener('scroll', trackScroll);
        document.removeEventListener('focusin', keepFocusedContentStill);
        rearmObserver.disconnect();
        revealObserver.disconnect();
        for (const animation of playing.values()) animation.cancel();
        playing.clear();
      };
    };

    configure();
    preference.addEventListener('change', configure);
    return () => {
      stop?.();
      preference.removeEventListener('change', configure);
    };
  }, []);

  return null;
}
