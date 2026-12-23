import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { getSupabaseAdmin } from '@/lib/supabase';
import { adminSessionToken, cookieLifetime, resolveAdminSession, sessionDigest } from '@/lib/admin-session';
export { ADMIN_EMAIL, adminIdentity } from '@/lib/admin-session';

export const ADMIN_COOKIE = '__Host-fpl-admin';
export const ADMIN_COOKIE_OPTIONS = {httpOnly:true,secure:true,sameSite:'strict' as const,path:'/'};
export const isProduction = () => process.env.VERCEL_ENV === 'production';
export function authClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: {autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}
  });
}

export async function issueAdminSession(userId:string){
  const token=adminSessionToken();
  const digest=sessionDigest(token);
  if(!digest)return null;
  const {data,error}=await getSupabaseAdmin().rpc('fpl_issue_admin_session',{p_token_hash:digest,p_user_id:userId});
  const maxAge=error?0:cookieLifetime(data);
  return maxAge>0?{token,maxAge}:null;
}

export async function authorizedAdmin() {
  if (!isProduction()) return null;
  const token=(await cookies()).get(ADMIN_COOKIE)?.value;
  if(!token)return null;
  return resolveAdminSession(token,{
    async find(digest){
      const {data,error}=await getSupabaseAdmin().from('fpl_admin_sessions').select('user_id,created_at,expires_at').eq('token_hash',digest).maybeSingle();
      return error||!data?null:data;
    },
    async user(id){
      const {data,error}=await getSupabaseAdmin().auth.admin.getUserById(id);
      return error?null:(data?.user??null);
    },
    async legacyUser(jwt){
      const {data,error}=await authClient().auth.getUser(jwt);
      return error?null:(data?.user??null);
    },
  });
}

// New session revocation is independent of Supabase Auth's access/refresh token lifecycle.
export async function revokeAdminSession(token:string|undefined){
  const digest=sessionDigest(token);
  if(!digest)return true; // existing short-lived JWTs keep their original expiry; browser cookie will be cleared
  try {
    const {error}=await getSupabaseAdmin().from('fpl_admin_sessions').delete().eq('token_hash',digest);
    return !error;
  }catch{return false}
}
export function sameOrigin(request:Request) {
  try { return new URL(request.headers.get('origin') || '').origin === 'https://foreigners.pl'; } catch { return false; }
}
