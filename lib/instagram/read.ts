import 'server-only';
import { TAG, toFeedPosts, type FeedPost } from './core';

export async function getInstagramPosts(): Promise<FeedPost[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  // Explicit, branch-scoped preview opt-in for public read-only feed visualization.
  if (!url || !key || (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production' && process.env.INSTAGRAM_PREVIEW_PUBLIC_FEED !== 'true')) return [];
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
