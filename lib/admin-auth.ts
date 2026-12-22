import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

export const ADMIN_EMAIL = 'connect@foreigners.pl';
export const ADMIN_COOKIE = '__Host-fpl-admin';
export const isProduction = () => process.env.VERCEL_ENV === 'production';
export function authClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: {autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}
  });
}
export async function authorizedAdmin() {
  if (!isProduction()) return null;
  const token=(await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token || token.length > 5000) return null;
  try {
    const { data, error } = await authClient().auth.getUser(token);
    const u=data?.user;
    return !error && u?.email?.toLowerCase()===ADMIN_EMAIL && u.email_confirmed_at ? { id:u.id, email:u.email } : null;
  } catch { return null; }
}
export function sameOrigin(request:Request) {
  try { return new URL(request.headers.get('origin') || '').origin === 'https://foreigners.pl'; } catch { return false; }
}
