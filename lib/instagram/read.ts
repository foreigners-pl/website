import 'server-only';
import { TAG, toFeedPosts, type FeedPost } from './core';
import { REVIEW_FEED } from './review-fixture';

export async function getInstagramPosts(): Promise<FeedPost[]> {
  // Preview fixture uses public, verified media and never writes to Supabase.
  if (process.env.VERCEL_ENV === 'preview') return REVIEW_FEED;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production')) return [];
  try {
    const origin = new URL(url).origin;
    const endpoint = new URL('/rest/v1/instagram_posts',origin);
    endpoint.searchParams.set('select','id,caption,permalink,storage_path,timestamp');
    endpoint.searchParams.set('order','timestamp.desc,id.desc');
    endpoint.searchParams.set('limit','6');
    const response = await fetch(endpoint,{headers:{apikey:key,Authorization:'Bearer '+key},next:{revalidate:3600,tags:[TAG]},signal:AbortSignal.timeout(4000)});
    return response.ok ? toFeedPosts(await response.json(),origin) : [];
  } catch { return []; }
}
