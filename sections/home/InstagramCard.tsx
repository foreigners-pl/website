'use client';
import { useState } from 'react';
import type { FeedPost } from '@/lib/instagram/core';

function toCardTitle(caption: string): string {
  const withoutHashtags = caption.split('#')[0].trim();
  const short = withoutHashtags.slice(0, 90).trim();
  if (!short) return 'Latest update from our Instagram.';
  return short.length < withoutHashtags.length ? `${short}...` : short;
}

export function InstagramCard({ post: current, fallback }: { post: FeedPost; fallback: FeedPost }) {
  const [failed, setFailed] = useState(false);
  const post = failed ? fallback : current;
  return (
<a
                href={post.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Instagram post: ${toCardTitle(post.caption)}`}
                className="group relative rounded-2xl aspect-[4/5] overflow-hidden text-white shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={post.mediaUrl}
                  onError={() => setFailed(true)}
                  alt={toCardTitle(post.caption)}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" aria-hidden="true" />
                <div className="relative z-10 p-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/85" aria-hidden="true">Instagram</div>
              </a>
  );
}
