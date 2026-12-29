import { createHash, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

// Review-only gate. Do not merge this file into the production branch.
const digest = Buffer.from('65ccfc698f0587bb98faaa3f15493d9795dae80f389c98ddc492579b432de5a0', 'hex');
const cookie = 'instagram_collab_review';
function authorized(value: string | undefined | null) {
  if (!value || value.length > 200) return false;
  return timingSafeEqual(createHash('sha256').update(value).digest(), digest);
}
function protect(response: NextResponse) {
  response.headers.set('X-Robots-Tag','noindex, nofollow, noarchive');
  response.headers.set('Cache-Control','private, no-store');
  response.headers.set('Referrer-Policy','no-referrer');
  return response;
}
export function proxy(request: NextRequest) {
  if (process.env.VERCEL_ENV === 'production') return NextResponse.next();
  const token = request.nextUrl.searchParams.get('review_access');
  if (authorized(token)) {
    const clean = request.nextUrl.clone();
    clean.searchParams.delete('review_access');
    const response = NextResponse.redirect(clean);
    response.cookies.set(cookie,token!,{httpOnly:true,secure:request.nextUrl.protocol==='https:',sameSite:'lax',path:'/',maxAge:60*60*24});
    return protect(response);
  }
  if (authorized(request.cookies.get(cookie)?.value)) return protect(NextResponse.next());
  return protect(new NextResponse('Private preview. Open the review link to continue.',{status:404}));
}
export const config = { matcher: ['/:path*'] };
