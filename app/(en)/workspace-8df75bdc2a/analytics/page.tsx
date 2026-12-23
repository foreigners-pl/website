import { loadTrafficReport } from '@/lib/traffic-server';
import { arrivalReport } from '@/lib/campaign-arrivals-server';
import { redirect } from 'next/navigation';
import { authorizedAdmin } from '@/lib/admin-auth';
import { getSupabaseAdmin } from '@/lib/supabase';
import AdminDashboard from '@/components/admin/AdminDashboard';
import type { Campaign } from '@/lib/admin-campaigns';
import { channelRows,rangeStart,ranges,safeEnquirySource,warsawDay,type RangeKey } from '@/lib/admin-analytics-view';
export const dynamic='force-dynamic';
export const revalidate=0;
export default async function AnalyticsPage(){
 const admin=await authorizedAdmin();if(!admin)redirect('/workspace-8df75bdc2a/login');
 const db=getSupabaseAdmin(), pageSize=500;
 const today=warsawDay(new Date());
 const rows:{created_at:string;utm_source:string|null}[]=[];
 const campaignQuery=db.from('fpl_utm_campaigns').select('id,created_at,name,landing_path,utm_source,utm_medium,utm_campaign,utm_content,utm_term').order('created_at',{ascending:false}).limit(500);
 const otherReports=Promise.all([campaignQuery,arrivalReport(),loadTrafficReport()]);
 let leadError=false;
 for(let offset=0;offset<100000;offset+=pageSize){
  const {data,error}=await db.from('lead_submissions').select('created_at,utm_source').order('created_at',{ascending:true}).order('id',{ascending:true}).range(offset,offset+pageSize-1);
  if(error){leadError=true;break}
  rows.push(...(data||[]));if((data?.length||0)<pageSize)break;
  if(offset+pageSize>=100000)leadError=true;
 }
 const months:Record<string,{total:number;attributed:number}>={};
 const days:Record<string,{total:number;attributed:number}>={};
 const sources=new Map<string,number>();
 const sourceMaps=new Map<RangeKey,Map<string,number>>(ranges.map(x=>[x.key,new Map()]));
 const starts=new Map(ranges.map(x=>[x.key,rangeStart(x.key,today)]));
 const bump=(map:Map<string,number>,key:string)=>map.set(key,(map.get(key)||0)+1);
 let first:string|null=null,last:string|null=null;
 for(const row of rows){
  const stamp=new Date(row.created_at);
  if(!Number.isFinite(stamp.getTime()))continue;
  const day=warsawDay(stamp);if(day>today)continue;
  const m=day.slice(0,7);
  const tagged=Boolean(row.utm_source?.trim());
  months[m]??={total:0,attributed:0};months[m].total++;if(tagged)months[m].attributed++;
  days[day]??={total:0,attributed:0};days[day].total++;if(tagged)days[day].attributed++;
  const source=safeEnquirySource(row.utm_source);bump(sources,source);
  for(const [key,map] of sourceMaps)if(day>=starts.get(key)!)bump(map,source);
  first??=row.created_at;last=row.created_at;
 }
 const [{data:campaigns,error:campaignError},arrivals,traffic]=await otherReports;
 const sourceRanges=Object.fromEntries([...sourceMaps].map(([key,map])=>[key,channelRows(map)])) as Record<RangeKey,ReturnType<typeof channelRows>>;
 return <AdminDashboard preview={false} arrivals={arrivals} traffic={traffic} summary={{asOf:today,days:Object.entries(days).map(([day,x])=>({day,...x})),months:Object.entries(months).map(([month,x])=>({month,...x})),sources:channelRows(sources),sourceRanges,first,last,leadError}} campaigns={(campaigns||[]) as Campaign[]} campaignError={!!campaignError}/>;
}
