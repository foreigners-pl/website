'use client';

import { useEffect, useLayoutEffect, useRef, useId, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';

export function MobileEnquiryDialog({ onClose, step, returnRoot, origin, children }: {
  onClose: () => void; step: number; returnRoot: RefObject<HTMLDivElement | null>; origin: RefObject<{ x: number; y: number }>; children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const previousStep = useRef(step);
  const savedFocus = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const body = document.body;
    const { x, y } = origin.current;
    const old = { position: body.style.position, top: body.style.top, left: body.style.left, width: body.style.width, overflow: body.style.overflow };
    savedFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    el.showModal();
    body.style.position = 'fixed';
    body.style.top = `-${y}px`;
    body.style.left = `-${x}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    closeButton.current?.focus({ preventScroll: true });
    const visual = window.visualViewport;
    const syncViewport = () => {
      if (!visual) return;
      el.style.height = `${visual.height}px`;
      el.style.top = `${visual.offsetTop}px`;
    };
    syncViewport();
    visual?.addEventListener('resize', syncViewport);
    visual?.addEventListener('scroll', syncViewport);
    return () => {
      visual?.removeEventListener('resize', syncViewport);
      visual?.removeEventListener('scroll', syncViewport);
      if (el.open) el.close();
      Object.assign(body.style, old);
      const previous = savedFocus.current;
      const target = previous?.isConnected && previous !== document.body
        ? previous : (returnRoot.current?.querySelector<HTMLElement>('button') ?? returnRoot.current?.querySelector<HTMLElement>('a[href]'));
      target?.focus({ preventScroll: true });
      window.scrollTo({ left: x, top: y, behavior: 'instant' });
    };
  }, []);

  useEffect(() => {
    if (!scroller.current) return;
    scroller.current.scrollTo({ top: 0, behavior: 'instant' });
    if (previousStep.current !== step) {
      previousStep.current = step;
      const heading = scroller.current.querySelector<HTMLElement>('h2, h3');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  }, [step]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 640px)');
    const closeOnDesktop = () => { if (media.matches) onClose(); };
    media.addEventListener('change', closeOnDesktop);
    closeOnDesktop();
    return () => media.removeEventListener('change', closeOnDesktop);
  }, [onClose]);

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      aria-modal="true"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const controls = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex="0"]') ?? []).filter(e => e.getClientRects().length > 0);
        if (!controls.length) return;
        if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls.at(-1)?.focus(); }
        else if (!event.shiftKey && document.activeElement === controls.at(-1)) { event.preventDefault(); controls[0].focus(); }
      }}
      className="fpl-enquiry fpl-mobile-enquiry-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-navy backdrop:bg-black/50"
    >
      <div className="fpl-mobile-enquiry-sheet flex h-full min-h-0 flex-col bg-[#f7f7f7]">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <h2 id={titleId} className="text-base font-semibold text-navy">Your enquiry</h2>
          <button ref={closeButton} type="button" onClick={onClose} className="min-h-11 rounded-lg border border-gray-300 px-4 text-sm font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">Close ✕</button>
        </header>
        <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] [&_input]:text-base [&_textarea]:text-base">
          {children}
        </div>
      </div>
    </dialog>, document.body
  );
}
