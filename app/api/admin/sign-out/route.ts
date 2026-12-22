import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, sameOrigin } from '@/lib/admin-auth';
export async function POST(request:Request) {
  if(!sameOrigin(request)) return NextResponse.json({error:'Forbidden'},{status:403});
  const r=NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
  r.cookies.set(ADMIN_COOKIE,'',{httpOnly:true,secure:true,sameSite:'strict',maxAge:0,path:'/'});
  return r;
}
