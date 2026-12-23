import { getSupabaseAdmin } from '@/lib/supabase';
import type { TrafficReport } from './traffic-metrics';
export const trafficEnabled=()=>process.env.VERCEL_ENV==='production' && process.env.FPL_SITE_TRAFFIC==='enabled' && /T.*Z$/.test(process.env.FPL_SITE_TRAFFIC_SINCE||'') && Number.isFinite(Date.parse(process.env.FPL_SITE_TRAFFIC_SINCE||''));
export async function loadTrafficReport():Promise<TrafficReport>{
 if(!trafficEnabled())return {state:'off'};
 try{
  const {data,error}=await getSupabaseAdmin().rpc('fpl_site_traffic_summary');
  return error || !Array.isArray(data) ? {state:'unavailable'} : {state:'ready',since:process.env.FPL_SITE_TRAFFIC_SINCE,days:data};
 }catch{return {state:'unavailable'};}
}
