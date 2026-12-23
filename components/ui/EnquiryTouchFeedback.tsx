'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';

// Touch browsers can defer :active until tap end. This visual-only fallback
// never cancels a pointer event or takes pointer capture, so swipes remain native.
export function EnquiryTouchFeedback({ children }: { children: ReactNode }) {
  const pressed = useRef<HTMLElement | null>(null);
  const clear = () => {
    pressed.current?.removeAttribute('data-fpl-pressed');
    pressed.current = null;
  };
  const down = (event: PointerEvent<HTMLDivElement>) => {
    clear();
    if (event.pointerType !== 'touch' || !(event.target instanceof Element)) return;
    const target = event.target.closest<HTMLElement>('.fpl-enquiry button:not(:disabled), .fpl-enquiry a[href]');
    if (!target) return;
    pressed.current = target;
    target.setAttribute('data-fpl-pressed', '');
  };
  return <div className="contents" onPointerDownCapture={down} onPointerUpCapture={clear} onPointerCancelCapture={clear} onPointerLeave={clear}>{children}</div>;
}
