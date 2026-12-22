import { NextResponse } from 'next/server';
import { authorizedAdmin,sameOrigin } from '@/lib/admin-auth';
import { getSupabaseAdmin } from '@/lib/supabase';
export const dynamic='force-dynamic';
const reply=(data:object,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
export async function POST(req:Request){
 if(!sameOrigin(req)||!await authorizedAdmin()) return reply({error:'Not authorized.'},403);
 try {
  const x=await req.json();
  const str=(key:string,max:number)=>typeof x[key]==='string'?x[key].trim().slice(0,max):'';
  const name=str('name',120),raw=str('landing_path',512),source=str('utm_source',100),medium=str('utm_medium',100),campaign=str('utm_campaign',100),content=str('utm_content',100),term=str('utm_term',100);
  if(!name||!raw||!source||!medium||!campaign) return reply({error:'Complete the required fields.'},400);
  if(!/^[a-zA-Z0-9_.-]+$/.test(source)||! /^[a-zA-Z0-9_.-]+$/.test(medium)||! /^[a-zA-Z0-9_.-]+$/.test(campaign)|| (content&&!/^[a-zA-Z0-9_.-]+$/.test(content))|| (term&&!/^[a-zA-Z0-9_.-]+$/.test(term))) return reply({error:'UTM values must use letters, numbers, periods, underscores or hyphens.'},400);
  const url=new URL(raw,'https://foreigners.pl');
  if(url.origin!=='https://foreigners.pl'||url.search||url.hash||url.username||url.password||/^\/(admin|api|workspace-8df75bdc2a)(\/|$)/i.test(url.pathname))return reply({error:'Use a public Foreigners.pl URL without query parameters.'},400);
  const {data,error}=await getSupabaseAdmin().from('fpl_utm_campaigns').insert({name,landing_path:url.pathname,utm_source:source.toLowerCase(),utm_medium:medium.toLowerCase(),utm_campaign:campaign.toLowerCase(),utm_content:content||null,utm_term:term||null}).select('id,created_at,name,landing_path,utm_source,utm_medium,utm_campaign,utm_content,utm_term').single();
  if(error||!data)return reply({error:'Could not save the campaign.'},503);
  return reply({campaign:data},201);
 }catch{return reply({error:'Invalid input.'},400)}
}
