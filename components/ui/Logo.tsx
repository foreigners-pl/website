'use client';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

const LOGO_ASPECT = 3349 / 730;

export default function Logo({ className = '', width, height }: LogoProps) {
  const resolvedHeight = height ?? (width ? Math.round(width / LOGO_ASPECT) : 36);
  const resolvedWidth = width ?? Math.round(resolvedHeight * LOGO_ASPECT);
  const hasExplicitSize = Boolean(width && height);
  const hasHeightClass = /(?:^|\s)(?:[\w-]+:)?h-/.test(className);

  return (
    <img
      src="/branding/logo.svg"
      alt="FOREIGNERS.pl"
      width={resolvedWidth}
      height={resolvedHeight}
      className={`${hasHeightClass ? '' : 'h-9 md:h-11'} w-auto ${className}`.trim()}
      style={hasExplicitSize ? { width, height, objectFit: 'contain' } : undefined}
    />
  );
}
