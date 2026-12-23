import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { ADMIN_EMAIL, ADMIN_COOKIE, ADMIN_COOKIE_OPTIONS, adminIdentity, authClient, issueAdminSession, isProduction, sameOrigin } from '@/lib/admin-auth';
export const dynamic='force-dynamic';
const reply=(data:object,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
export async function POST(request:Request) {
  if(!isProduction() || !sameOrigin(request)) return reply({error:'Sign-in is available on the live site only.'},403);
  try {
    const {email,code}=await request.json();
    if(typeof email!=='string' || email.trim().toLowerCase()!==ADMIN_EMAIL || typeof code!=='string' || !/^\d{6,10}$/.test(code)) return reply({error:'Invalid email or code.'},400);
    const {data:allowed,error:rateError}=await getSupabaseAdmin().rpc('fpl_admin_auth_rate_limit',{p_bucket:'verify',p_window_seconds:600,p_limit:10});
    if(rateError || allowed!==true) return reply({error:'Too many attempts. Please wait 10 minutes.'},429);
    const {data,error}=await authClient().auth.verifyOtp({email:ADMIN_EMAIL,token:code,type:'email'});
    const u=data?.user,s=data?.session;
    const identity=adminIdentity(u);
    if(error || !s?.access_token || !identity) return reply({error:'Invalid or expired code.'},401);
    // Only a fresh and successful OTP can issue a persistent workspace lease.
    let session:Awaited<ReturnType<typeof issueAdminSession>>;
    try{session=await issueAdminSession(identity.id)}catch{session=null}
    if(!session)return reply({error:'Could not establish a secure session. Please request a new code and retry.'},503);
    const result=reply({ok:true});
    result.cookies.set(ADMIN_COOKIE,session.token,{...ADMIN_COOKIE_OPTIONS,maxAge:session.maxAge});
    return result;
  } catch { return reply({error:'Unable to verify code.'},400); }
}
