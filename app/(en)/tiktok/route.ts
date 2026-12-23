import { NextRequest, NextResponse } from 'next/server';

const taggedLanding = '/?utm_source=tiktok&utm_medium=organic_social&utm_campaign=tiktok_bio&utm_id=bfffab20-5f8c-4318-a578-6fc31f3b3a19';

function redirect(request: NextRequest) {
  const base = process.env.VERCEL_ENV === 'preview' ? request.nextUrl.origin : 'https://foreigners.pl';
  const response = NextResponse.redirect(new URL(taggedLanding, base), 307);
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export const GET = redirect;
export const HEAD = redirect;
