import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {authorized, graphPosts, parseGraph, preparePosts, validMedia, validPermalink, downloadImage, publishSnapshot, toFeedPosts, IMAGE_MAX} from '../lib/instagram/core.ts';
const fixture = (id, type='IMAGE')=>({id,media_type:type,caption:'Mock post',permalink:'https://www.instagram.com/p/test_'+id+'/',timestamp:'2026-12-19T12:00:00Z',media_url:'https://scontent.example.cdninstagram.com/photo.jpg',thumbnail_url:'https://scontent.example.fbcdn.net/thumbnail.jpg'});
const png=await sharp({create:{width:400,height:500,channels:3,background:'#0b1e36'}}).png().toBuffer();
const image=()=>new Response(png,{headers:{'content-type':'image/png'}});
test('cron authentication fails closed and validates exact bearer',()=>{
 assert.equal(authorized('Bearer anything',undefined),false);
 assert.equal(authorized(null,'long-secret-01234567'),false);
 assert.equal(authorized('Bearer wrong-secret-01234567','long-secret-01234567'),false);
 assert.equal(authorized('Bearer long-secret-01234567','long-secret-01234567'),true);
});
test('official Graph media request, no token in URL; carousel and video thumbnail',async()=>{
 const seen=[];
 const posts=await graphPosts('123','mock-token','v27.0',async(url,init)=>{
  assert.equal(url.hostname,'graph.facebook.com');assert.equal(url.pathname,'/v27.0/123/media');
  assert.equal(url.searchParams.get('limit'),'6');assert.equal(url.searchParams.has('access_token'),false);
  assert.equal(init.headers.Authorization,'Bearer mock-token');assert.equal(init.redirect,'error');
  return Response.json({data:[fixture('1'),fixture('2','VIDEO'),fixture('3','CAROUSEL_ALBUM')]});
 });
 assert.equal(posts[1].source,fixture('2').thumbnail_url);
 const result=await preparePosts(posts,async(url)=>{seen.push(url);return image()});
 assert.equal(result.length,3);assert.ok(seen.includes(fixture('2').thumbnail_url));
 for(const {row,bytes} of result){assert.ok(bytes.length<=IMAGE_MAX);assert.equal((await sharp(bytes).metadata()).format,'webp');assert.match(row.storage_path,/^posts\/[0-9]+\/[a-f0-9]{64}\.webp$/);}
 assert.deepEqual((await preparePosts(posts,async()=>image())).map(p=>p.row.storage_path),result.map(p=>p.row.storage_path));
});
test('bad/empty Graph responses and unsafe URLs are rejected',async()=>{
 for(const data of [[],[fixture('1'),fixture('1')],[{...fixture('1'),media_url:'http://localhost/a'}],[{...fixture('1','VIDEO'),thumbnail_url:undefined}]])assert.throws(()=>parseGraph({data}));
 assert.equal(validMedia('https://evilfbcdn.net/image'),false);assert.equal(validMedia('https://x.cdninstagram.com:123/image'),false);
 assert.equal(validPermalink('https://instagram.com.evil.example/p/x/'),false);
 await assert.rejects(downloadImage(fixture('1').media_url,async()=>new Response(null,{status:302,headers:{location:'http://127.0.0.1/a'}})));
 await assert.rejects(downloadImage(fixture('1').media_url,async()=>new Response('not image',{headers:{'content-type':'image/png'}})));
 await assert.rejects(downloadImage(fixture('1').media_url,async()=>new Response(png,{headers:{'content-type':'image/png','content-length':'8000001'}})));
});
test('partial download or upload cannot replace/prune current snapshot; full success invalidates before cleanup',async()=>{
 const posts=parseGraph({data:[fixture('1'),fixture('2')]});
 let calls=0;await assert.rejects(preparePosts(posts,async()=>++calls===1?image():new Response('',{status:502})));
 const ready=await preparePosts(posts,async()=>image());
 const order=[];
 const ops={upload:async({row})=>{order.push('upload '+row.id);if(row.id==='2')throw Error('failed');},replace:async()=>order.push('replace'),invalidate:()=>order.push('invalidate'),prune:async()=>order.push('prune')};
 await assert.rejects(publishSnapshot(ready,ops));assert.deepEqual(order,['upload 1','upload 2']);
 order.length=0;await publishSnapshot(ready,{...ops,upload:async({row})=>order.push('upload '+row.id)});
 assert.deepEqual(order,['upload 1','upload 2','replace','invalidate','prune']);
 const rows=ready.map(p=>p.row);
 assert.equal(toFeedPosts(rows,'https://example.supabase.co').length,2);
 assert.equal(toFeedPosts([{...rows[0],storage_path:'../private'}],'https://example.supabase.co').length,0);
 assert.deepEqual(toFeedPosts([], 'https://example.supabase.co'),[]);
});
