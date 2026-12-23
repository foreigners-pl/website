'use client';

import { useEffect, useRef, useState } from 'react';

const numberFormatter = new Intl.NumberFormat('en-US');

interface CountUpProps {
  value: number;
  suffix?: string;
  grouping?: boolean;
  duration?: number;
  delay?: number;
}

/** Keep the final value server-rendered and readable; animate only when visible. */
export default function CountUp({
  value,
  suffix = '',
  grouping = true,
  duration = 2600,
  delay = 0,
}: CountUpProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(value);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || typeof IntersectionObserver === 'undefined') return;

    let frame = 0;
    let timer = 0;
    let start: number | undefined;
    let finished = false;

    const rect = element.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) return;

    setCount(0);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || finished) return;
      observer.disconnect();

      const tick = (now: number) => {
        if (finished) return;
        start ??= now;
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 2);
        setCount(progress === 1 ? value : Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
        else finished = true;
      };
      timer = window.setTimeout(() => {
        if (!finished) frame = requestAnimationFrame(tick);
      }, delay);
    }, { threshold: 0.25 });

    const onPreferenceChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      finished = true;
      observer.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      setCount(value);
    };

    observer.observe(element);
    preference.addEventListener('change', onPreferenceChange);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      preference.removeEventListener('change', onPreferenceChange);
    };
  }, [delay, duration, value]);

  const formatted = (number: number) =>
    (grouping ? numberFormatter.format(number) : String(number)) + suffix;
  const finalText = formatted(value);

  return (
    <span ref={elementRef} className="relative inline-block whitespace-nowrap tabular-nums">
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true" className="invisible">{finalText}</span>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 text-center">{formatted(count)}</span>
    </span>
  );
}
