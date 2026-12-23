import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, ADMIN_COOKIE_OPTIONS, isProduction, revokeAdminSession, sameOrigin } from '@/lib/admin-auth';
const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex'};
export async function POST(request:Request) {
  if(!isProduction()||!sameOrigin(request)) return NextResponse.json({error:'Forbidden'},{status:403,headers});
  const token=(await cookies()).get(ADMIN_COOKIE)?.value;
  const revoked=await revokeAdminSession(token);
  const response=NextResponse.json(revoked?{ok:true,cleared:true}:{ok:false,cleared:true,error:'Browser signed out, but server revocation could not be confirmed.'},{status:revoked?200:503,headers});
  // Clear the current browser even if the session store is temporarily unavailable.
  response.cookies.set(ADMIN_COOKIE,'',{...ADMIN_COOKIE_OPTIONS,maxAge:0});
  return response;
}
