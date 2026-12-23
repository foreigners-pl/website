import { NextResponse } from 'next/server';
import { getInstagramPosts } from '@/lib/instagram/read';
export async function GET() {
  const posts=await getInstagramPosts();
  return NextResponse.json({posts:posts.map(({postUrl,...post})=>({...post,permalink:postUrl}))});
}
