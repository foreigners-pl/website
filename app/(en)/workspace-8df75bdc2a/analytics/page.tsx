import { loadTrafficReport } from '@/lib/traffic-server';
import { arrivalReport } from '@/lib/campaign-arrivals-server';
import { redirect } from 'next/navigation';
import { authorizedAdmin } from '@/lib/admin-auth';
import { getSupabaseAdmin } from '@/lib/supabase';
import AdminDashboard from '@/components/admin/AdminDashboard';
import type { Campaign } from '@/lib/admin-campaigns';
export const dynamic='force-dynamic';
export const revalidate=0;
export default async function AnalyticsPage(){
 const admin=await authorizedAdmin();if(!admin)redirect('/workspace-8df75bdc2a/login');
 const db=getSupabaseAdmin(), pageSize=500;
 const rows:{created_at:string;utm_source:string|null;contact_method:string|null}[]=[];
 let leadError=false;
 for(let offset=0;offset<100000;offset+=pageSize){
  const {data,error}=await db.from('lead_submissions').select('created_at,utm_source,contact_method').order('created_at',{ascending:true}).order('id',{ascending:true}).range(offset,offset+pageSize-1);
  if(error){leadError=true;break}
  rows.push(...(data||[]));if((data?.length||0)<pageSize)break;
  if(offset+pageSize>=100000)leadError=true;
 }
 const months:Record<string,{total:number;attributed:number}>={};
 const days:Record<string,{total:number;attributed:number}>={};
 const dayFmt=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'});
 const sources:Record<string,number>={};
 let first:string|null=null,last:string|null=null;
 for(const row of rows){const m=row.created_at?.slice(0,7);if(!m||!/^\d{4}-\d\d$/.test(m))continue;months[m]??={total:0,attributed:0};months[m].total++;if(row.utm_source)months[m].attributed++;const day=dayFmt.format(new Date(row.created_at));days[day]??={total:0,attributed:0};days[day].total++;if(row.utm_source)days[day].attributed++;const source=row.utm_source?.toLowerCase().slice(0,80) || 'Unattributed';sources[source]=(sources[source]||0)+1;first??=row.created_at;last=row.created_at;}
 const {data:campaigns,error:campaignError}=await db.from('fpl_utm_campaigns').select('id,created_at,name,landing_path,utm_source,utm_medium,utm_campaign,utm_content,utm_term').order('created_at',{ascending:false}).limit(500);
 const [arrivals,traffic]=await Promise.all([arrivalReport(),loadTrafficReport()]);
 return <AdminDashboard preview={false} arrivals={arrivals} traffic={traffic} summary={{days:Object.entries(days).map(([day,x])=>({day,...x})),months:Object.entries(months).map(([month,x])=>({month,...x})),sources:Object.entries(sources).map(([name,total])=>({name,total})).sort((a,b)=>b.total-a.total),first,last,leadError}} campaigns={(campaigns||[]) as Campaign[]} campaignError={!!campaignError}/>;
}
