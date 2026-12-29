import { createHash, timingSafeEqual } from 'node:crypto';
import sharp from 'sharp';

export const BUCKET = 'instagram-media';
export const TAG = 'instagram-posts';
export const IMAGE_MAX = 150_000;
export const LIMIT = 6;
export type MediaType = 'IMAGE' | 'CAROUSEL_ALBUM' | 'VIDEO';
export type StoredPost = { id: string; caption: string; media_type: MediaType; permalink: string; storage_path: string; timestamp: string; synced_at: string };
export type FeedPost = { id: string; caption: string; postUrl: string; mediaUrl: string };
type GraphPost = Omit<StoredPost, 'synced_at' | 'storage_path'> & { source: string };
export const isId = (v: unknown): v is string => typeof v === 'string' && /^[0-9]{1,32}$/.test(v);
export const isPath = (v: unknown): v is string => typeof v === 'string' && /^posts\/[0-9]{1,32}\/[a-f0-9]{64}\.webp$/.test(v);
export function validPermalink(v: unknown): v is string {
  if (typeof v !== 'string') return false;
  try { const u = new URL(v); return u.protocol === 'https:' && ['instagram.com','www.instagram.com'].includes(u.hostname) && !u.port && !u.username && !u.password && /^\/(p|reel|tv)\/[A-Za-z0-9_-]+\/?$/.test(u.pathname) && !u.search && !u.hash; } catch { return false; }
}
export function validMedia(v: unknown): v is string {
  if (typeof v !== 'string' || v.length > 4096) return false;
  try { const u = new URL(v); return u.protocol === 'https:' && !u.username && !u.password && !u.port && !u.hash && /\.(cdninstagram\.com|fbcdn\.net)$/.test(u.hostname); } catch { return false; }
}
export function authorized(header: string | null, secret: string | undefined) {
  if (!secret || !header || secret.length < 16 || header.length > 4096) return false;
  const digest = (s: string) => createHash('sha256').update(s).digest();
  return timingSafeEqual(digest(header), digest('Bearer ' + secret));
}
export function parseGraph(payload: unknown, allowEmpty = false): GraphPost[] {
  if (!payload || typeof payload !== 'object' || !('data' in payload) || !Array.isArray(payload.data) || (!allowEmpty && !payload.data.length) || payload.data.length > LIMIT || 'error' in payload) throw Error('invalid_graph_response');
  const ids = new Set<string>();
  const posts = payload.data.map((item): GraphPost => {
    if (!item || typeof item !== 'object' || !isId(item.id) || ids.has(item.id) || !validPermalink(item.permalink) || !['IMAGE','CAROUSEL_ALBUM','VIDEO'].includes(item.media_type)) throw Error('invalid_graph_media');
    const source = item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url;
    if (!validMedia(source) || typeof item.timestamp !== 'string' || !Number.isFinite(Date.parse(item.timestamp)) || (item.caption !== undefined && typeof item.caption !== 'string')) throw Error('invalid_graph_fields');
    ids.add(item.id);
    return { id:item.id, caption:(item.caption || '').slice(0,2200), media_type:item.media_type, permalink:item.permalink, timestamp:new Date(item.timestamp).toISOString(), source };
  });
  return posts.sort((a,b) => b.timestamp.localeCompare(a.timestamp));
}
async function boundedBody(response: Response, max: number) {
  if (!response.ok || !response.body) throw Error('upstream_response');
  const declared = Number(response.headers.get('content-length'));
  if (declared > max) throw Error('max_bytes');
  const reader = response.body.getReader(); const chunks: Uint8Array[] = []; let size = 0;
  try { while (true) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > max) throw Error('max_bytes'); chunks.push(value); } }
  finally { await reader.cancel().catch(() => {}); }
  return Buffer.concat(chunks);
}
// The public profile can contain accepted collaborations owned by another
// account. Meta exposes those separately from the account's /media edge.
// Match the shortcode as well as the ID since a reel can appear with a /p/
// or /reel/ permalink, and different edges may expose different media IDs.
export function mergeGraphPosts(owned: GraphPost[], collaborative: GraphPost[]): GraphPost[] {
  const ids = new Set<string>();
  const shortcodes = new Set<string>();
  const merged: GraphPost[] = [];
  for (const post of [...owned, ...collaborative]) {
    const shortcode = new URL(post.permalink).pathname.split('/')[2];
    if (ids.has(post.id) || shortcodes.has(shortcode)) continue;
    ids.add(post.id);
    shortcodes.add(shortcode);
    merged.push(post);
  }
  return merged.sort((a,b) => b.timestamp.localeCompare(a.timestamp) || b.id.localeCompare(a.id)).slice(0,LIMIT);
}
export async function graphPosts(id: string, token: string, version = 'v27.0', request = fetch) {
  if (!isId(id) || !token || !/^v\d{2}\.0$/.test(version)) throw Error('invalid_config');
  async function readEdge(edge: 'media' | 'collaborative_media') {
    const url = new URL(`https://graph.facebook.com/${version}/${id}/${edge}`);
    url.searchParams.set('fields','id,caption,media_type,media_url,thumbnail_url,permalink,timestamp');
    url.searchParams.set('limit',String(LIMIT));
    const response = await request(url, { headers:{Authorization:'Bearer '+token}, redirect:'error', cache:'no-store', signal:AbortSignal.timeout(10000) });
    return parseGraph(JSON.parse((await boundedBody(response, 256_000)).toString('utf8')),edge === 'collaborative_media');
  }
  // If either request fails, the caller retains its previous complete snapshot.
  // A genuinely empty collaboration edge is valid: only owned media is used.
  const [owned, collaborative] = await Promise.all([readEdge('media'),readEdge('collaborative_media')]);
  return mergeGraphPosts(owned,collaborative);
}
export async function downloadImage(source: string, request = fetch) {
  let url = source;
  for (let redirects = 0; redirects <= 2; redirects++) {
    if (!validMedia(url)) throw Error('unsafe_media_url');
    const response = await request(url, { redirect:'manual', cache:'no-store', signal:AbortSignal.timeout(10000) });
    if ([301,302,303,307,308].includes(response.status)) {
      const location = response.headers.get('location'); await response.body?.cancel(); if (!location || redirects === 2) throw Error('redirect_limit');
      url = new URL(location,url).href; continue;
    }
    if (!/^image\/(jpeg|png|webp)(?:;|$)/i.test(response.headers.get('content-type') || '')) throw Error('invalid_image_type');
    const input = await boundedBody(response,8_000_000);
    const image = sharp(input,{limitInputPixels:25_000_000,failOn:'error'});
    const meta = await image.metadata();
    if (!['jpeg','png','webp'].includes(meta.format || '') || !meta.width || !meta.height || (meta.pages || 1) > 1) throw Error('invalid_image');
    for (const [width,quality] of [[900,78],[800,65],[700,55],[580,45],[440,35]] as const) {
      const bytes = await sharp(input,{limitInputPixels:25_000_000,failOn:'error'}).rotate().resize({width,height:width,fit:'inside',withoutEnlargement:true}).webp({quality}).toBuffer();
      if (bytes.length <= IMAGE_MAX) return bytes;
    }
    throw Error('image_too_large');
  }
  throw Error('redirect_limit');
}
export async function preparePosts(posts: GraphPost[], request = fetch) {
  const output: { row: StoredPost; bytes: Buffer }[] = [];
  const synced_at = new Date().toISOString();
  for (let i=0; i<posts.length; i+=2) {
    output.push(...await Promise.all(posts.slice(i,i+2).map(async ({source,...post}) => {
      const bytes = await downloadImage(source,request);
      const hash = createHash('sha256').update(bytes).digest('hex');
      return {row:{...post,storage_path:`posts/${post.id}/${hash}.webp`,synced_at},bytes};
    })));
  }
  return output;
}
export function toFeedPosts(data: unknown, origin: string): FeedPost[] {
  if (!Array.isArray(data) || !data.length || data.length > LIMIT) return [];
  const seen = new Set<string>();
  const result: FeedPost[] = [];
  for (const row of data) {
    if (!row || !isId(row.id) || seen.has(row.id) || typeof row.caption !== 'string' || !validPermalink(row.permalink) || !isPath(row.storage_path) || !row.storage_path.startsWith('posts/'+row.id+'/')) return [];
    seen.add(row.id);result.push({id:row.id,caption:row.caption,postUrl:row.permalink,mediaUrl:`${origin}/storage/v1/object/public/${BUCKET}/${row.storage_path}`});
  }
  return result;
}

// Preserve the existing rows on any incomplete upload. The caller holds the
// database lease until all operations finish.
export async function publishSnapshot(prepared: {row:StoredPost;bytes:Buffer}[], ops: {
  upload: (item:{row:StoredPost;bytes:Buffer})=>Promise<void>;
  replace: (rows:StoredPost[])=>Promise<void>;
  invalidate: ()=>void;
  prune: (paths:Set<string>)=>Promise<void>;
}) {
  if (!prepared.length || prepared.length > LIMIT) throw Error('empty_snapshot');
  for (const item of prepared) await ops.upload(item);
  await ops.replace(prepared.map(item=>item.row));
  ops.invalidate();
  await ops.prune(new Set(prepared.map(item=>item.row.storage_path)));
}
