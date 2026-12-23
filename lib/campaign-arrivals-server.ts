import { cache } from 'react';
import { getSupabaseAdmin } from '@/lib/supabase';
import type { ArrivalReport } from './campaign-arrivals';
export const trackingEnabled = () => process.env.VERCEL_ENV==='production' && process.env.FPL_CAMPAIGN_ARRIVALS==='enabled';
export const arrivalReport=cache(async ():Promise<ArrivalReport>=>{
 if(!trackingEnabled())return {state:'off'};
 try {
  const {data,error}=await getSupabaseAdmin().rpc('fpl_campaign_arrival_summary');
  const since=process.env.FPL_CAMPAIGN_ARRIVALS_SINCE;
  if(!since || !/^\d{4}-\d{2}-\d{2}$/.test(since) || error || !data || !Array.isArray(data.rows))return {state:'unavailable'};
  return {state:'ready',asOf:data.asOf,since,rows:data.rows};
 } catch {return {state:'unavailable'};}
});
