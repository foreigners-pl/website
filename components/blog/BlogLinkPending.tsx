'use client';

import { useLinkStatus } from 'next/link';

/** A fixed, indeterminate hint for slow App Router transitions; it never delays navigation. */
export default function BlogLinkPending() {
  const { pending } = useLinkStatus();
  return (
    <>
      <span aria-hidden="true" data-blog-link-pending={pending ? 'true' : 'false'}
        className={'pointer-events-none absolute inset-x-1 top-0 z-10 h-0.5 overflow-hidden rounded-full transition-opacity duration-150 motion-reduce:duration-0 ' + (pending ? 'opacity-100 delay-150' : 'opacity-0 delay-0')}>
        <span className={'block h-full w-full bg-primary ' + (pending ? 'motion-safe:animate-pulse' : '')} />
      </span>
      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">{pending ? 'Loading page…' : ''}</span>
    </>
  );
}
