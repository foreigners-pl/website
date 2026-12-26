'use client';

import Image from 'next/image';

interface PartnerLogoProps {
  name: string;
  logo: string;
  url: string;
  className?: string;
  tabIndex?: number;
  decorative?: boolean;
}

export default function PartnerLogo({
  name,
  logo,
  url,
  className = '',
  tabIndex,
  decorative = false,
}: PartnerLogoProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      aria-hidden={decorative || undefined}
      className={`group block relative h-32 w-full rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy ${className}`.trim()}
    >
      <div className="relative h-full w-full flex items-center justify-center transition-all duration-300 md:group-hover:scale-105 md:group-hover:drop-shadow-xl">
        <Image
          src={logo}
          alt={decorative ? '' : `${name} logo`}
          fill
          unoptimized
          className="object-contain transition-all duration-300"
        />
      </div>
    </a>
  );
}
