import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getSupabaseAdmin } from '@/lib/supabase';
import { ADMIN_EMAIL, isProduction, sameOrigin } from '@/lib/admin-auth';
export const dynamic='force-dynamic';
const reply=(data:object,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
export async function POST(request:Request) {
  if (!isProduction() || !sameOrigin(request)) return reply({error:'Sign-in is available on the live site only.'},403);
  try {
    const { email }=await request.json();
    if(typeof email!=='string' || email.trim().toLowerCase()!==ADMIN_EMAIL) return reply({error:'This account is not authorized.'},403);
    const db=getSupabaseAdmin();
    for(const [bucket,seconds,limit] of [['send-minute',60,1],['send-hour',3600,5]] as const) {
      const {data,error}=await db.rpc('fpl_admin_auth_rate_limit',{p_bucket:bucket,p_window_seconds:seconds,p_limit:limit});
      if(error || data!==true) return reply({error:'Please wait before requesting another code.'},429);
    }
    if(!process.env.RESEND_API_KEY) return reply({error:'Email delivery is not configured.'},503);
    const { data,error }=await db.auth.admin.generateLink({type:'magiclink',email:ADMIN_EMAIL});
    const code=data?.properties?.email_otp;
    if(error || !code || !/^\d{6,10}$/.test(code)) return reply({error:'Could not create a sign-in code.'},503);
    const mail=await new Resend(process.env.RESEND_API_KEY).emails.send({
      from:'Foreigners.pl Admin <noreply@foreigners.pl>',to:ADMIN_EMAIL,
      subject:'Foreigners.pl admin sign-in code',
      text:'Your Foreigners.pl admin sign-in code is: '+code+'\n\nEnter it only on https://foreigners.pl/workspace-8df75bdc2a/login. Do not forward it. If you did not request it, disregard this email.'
    });
    if(mail.error) return reply({error:'Email could not be sent. Please retry later.'},503);
    return reply({ok:true});
  } catch { return reply({error:'Unable to process sign-in.'},400); }
}
