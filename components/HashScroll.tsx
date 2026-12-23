'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function scrollToHash() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return;
  const targetId = hash === 'consultation' ? 'consultation' : hash;
  const element = document.getElementById(targetId) ?? (hash === 'consultation' ? document.getElementById('individual-enquiry') : null);
  if (!element) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const timer = window.setTimeout(scrollToHash, 40);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, [pathname]);

  return null;
}
