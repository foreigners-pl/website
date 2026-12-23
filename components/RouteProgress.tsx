'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function RouteProgress() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const show = () => {
      bar.current?.classList.add('is-on');
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      if (target.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(target.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      show();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    bar.current?.classList.add('is-on');
    const timer = window.setTimeout(() => bar.current?.classList.remove('is-on'), 280);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="fpl-route-progress pointer-events-none fixed inset-x-0 top-0 z-[300] h-0.5 origin-left bg-primary"
    />
  );
}
