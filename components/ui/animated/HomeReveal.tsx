import type { ReactNode } from 'react';

// These wrappers are plain, visible HTML on the server and without JavaScript.
export function HomeReveal({ children, className, order = 0 }: {
  children: ReactNode;
  className?: string;
  order?: number;
}) {
  return <div className={className} data-home-reveal={order}>{children}</div>;
}
