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
                className="group relative rounded-2xl aspect-[4/5] overflow-hidden text-white shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={post.mediaUrl}
                  onError={() => setFailed(true)}
                  alt={toCardTitle(post.caption)}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/5" />

                <div className="flex h-full flex-col justify-between p-5">
                  <div className="relative z-10 text-xs font-semibold uppercase tracking-[0.16em] text-white/85">Instagram</div>

                  <div className="relative z-10 -mx-5 -mb-5 mt-6 bg-black/55 px-5 py-4 backdrop-blur-[1px]">
                    <h3 className="font-display leading-tight font-semibold text-[20px] sm:text-[24px] lg:text-[26px] text-left">
                      <span
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {toCardTitle(post.caption)}
                      </span>
                    </h3>
                  </div>
                </div>
              </a>
  );
}
