'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const first = useRef(true);
  const animate = !first.current;

  useEffect(() => {
    first.current = false;
  }, [pathname]);

  return (
    <div key={pathname} className={animate ? 'fpl-page-enter' : undefined}>
      {children}
    </div>
  );
}
