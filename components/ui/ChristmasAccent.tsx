'use client';

import { useEffect, useState } from 'react';
import styles from './ChristmasAccent.module.css';

function SnowFlurry({ variant }: { variant: 'logo' | 'card' }) {
  return (
    <span aria-hidden="true" data-christmas-snow={variant} className={`${styles.snow} ${styles[variant]}`}>
      {Array.from({ length: variant === 'logo' ? 3 : 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 12 12" aria-hidden="true" focusable="false" className={styles.flake}>
          <path d="M6 1.2v9.6M1.85 3.6l8.3 4.8m0-4.8-8.3 4.8M6 1.2 4.85 2.5M6 1.2l1.15 1.3M6 10.8 4.85 9.5M6 10.8l1.15-1.3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
        </svg>
      ))}
    </span>
  );
}


// Temporary, purely decorative accents. Automatically disappear on 5 January,
// Poland time, without a future deployment. Rendering is absolute and never
// changes the logo size, card dimensions, or the form's interactive area.
const START = Date.parse('2026-12-24T00:00:00+01:00');
const END = Date.parse('2027-01-05T00:00:00+01:00');

export default function ChristmasAccent({ variant }: { variant: 'logo' | 'card' }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(Date.now() >= START && Date.now() < END);
    update();
    const now = Date.now();
    const timeout = now < START ? START - now : END - now;
    const timer = timeout > 0 && timeout < 2147483647 ? window.setTimeout(update, timeout + 50) : undefined;
    return () => { if (timer !== undefined) window.clearTimeout(timer); };
  }, []);
  if (!visible) return null;

  if (variant === 'logo') {
    return (
      <>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 332.47 286.55"
        width={15} height={13}
        data-christmas-accent="logo"
        className="pointer-events-none absolute left-[-7.63px] top-[1.85px] z-10 h-[12.56px] w-[14.57px] select-none sm:left-[-8.59px] sm:top-[2.08px] sm:h-[14.13px] sm:w-[16.4px] md:left-[-9.54px] md:top-[2.31px] md:h-[15.7px] md:w-[18.22px]">
        <path d="M276.49 51.85C206.56 21.39 125.12 6.56 83.75 63.97C46.74 114.7 73.53 186.47 48.79 232.93C87.26 223.93 122.29 218.13 156.6 205.07L272.55 118.62Z" fill="#8B1E2D" stroke="#651521" strokeWidth="9.12" strokeLinejoin="round"/>
        <path d="M268.89 50.99C241.48 112.03 197.2 163.48 144.74 191.93C129.98 200.02 137.54 223.96 152.45 228.2C194.94 238.13 282.74 151.06 311.73 89.69C325.91 59.48 281.21 23.65 268.89 50.99Z" fill="#fff" stroke="#d3dce5" strokeWidth="9.12"/>
        <circle cx="47.6" cy="238.95" r="41.04" fill="#fff" stroke="#d3dce5" strokeWidth="9.12"/>
      </svg>
      <SnowFlurry variant="logo" />
      </>
    );
  }

  return (
    <>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 80 38"
      data-christmas-accent="card"
      className="pointer-events-none absolute -top-[13px] right-3 z-20 h-[29px] w-[61px] select-none sm:-top-[15px] sm:h-[32px] sm:w-[67px]">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 27C32 23 37 17 51 9" stroke="#356250" strokeWidth="1.7"/>
        <g stroke="#447c64" strokeWidth="1.7">
          <path d="M23 25l-7-8m7 8 1-10M30 22l-3-11m3 11 7-3M37 18l-2-10m2 10 8-3M44 14l-1-9m1 9 8-2"/>
          <path d="M18 27l-7-3m7 3-1 5M31 22l3 6m3-10 5 5"/>
        </g>
        <g stroke="#8aafc6" strokeWidth="1.2" opacity=".95">
          <path d="M64 9v13m-6.5-6.5h13m-11.3-4.7 9.2 9.2m0-9.2-9.2 9.2"/>
          <path d="M64 9l-1.6 2m1.6-2 1.6 2m-1.6 11-1.6-2m1.6 2 1.6-2"/>
          <path d="M72 27v6m-3-3h6M72 27l-1 1m1-1 1 1"/>
        </g>
      </g>
      <circle cx="31" cy="24" r="2.8" fill="#aa2632" stroke="#fff" strokeWidth=".6"/>
      <circle cx="38" cy="22.8" r="2.3" fill="#b6202c" stroke="#fff" strokeWidth=".6"/>
      <circle cx="26" cy="28" r="2.2" fill="#b6202c" stroke="#fff" strokeWidth=".6"/>
      <circle cx="55" cy="26" r="1.8" fill="#c6a05e"/>
    </svg>
    <SnowFlurry variant="card" />
    </>
  );
}
