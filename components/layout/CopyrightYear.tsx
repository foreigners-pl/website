'use client';

import { useSyncExternalStore } from 'react';

function getYear() {
  return Math.max(2027, new Date().getFullYear());
}

// Recheck when a cached page hydrates, and when a visitor returns to an open tab.
function subscribe(onChange: () => void) {
  window.addEventListener('focus', onChange);
  document.addEventListener('visibilitychange', onChange);
  const timer = window.setInterval(onChange, 60_000);
  return () => {
    window.removeEventListener('focus', onChange);
    document.removeEventListener('visibilitychange', onChange);
    window.clearInterval(timer);
  };
}

export default function CopyrightYear({ initialYear }: { initialYear: number }) {
  return useSyncExternalStore(subscribe, getYear, () => initialYear);
}
