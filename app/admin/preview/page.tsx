import { notFound } from 'next/navigation';
import AdminDashboard from '@/components/admin/AdminDashboard';
export const dynamic='force-dynamic';
export default function AdminPreviewPage(){
 if(process.env.VERCEL_ENV!=='preview')notFound();
 return <AdminDashboard preview summary={{first:'2026-08-01',last:'2026-12-22',leadError:false,months:[{month:'2026-08',total:28,attributed:15},{month:'2026-09',total:42,attributed:22},{month:'2026-10',total:36,attributed:20},{month:'2026-11',total:63,attributed:39},{month:'2026-12',total:52,attributed:31}],sources:[{name:'instagram',total:56},{name:'google',total:34},{name:'tiktok',total:18},{name:'linkedin',total:19},{name:'Unattributed',total:94}]}} campaigns={[{id:'00000000-0000-0000-0000-000000000001',created_at:'2026-12-10',name:'TRC December campaign',landing_path:'/services/immigration/trc',utm_source:'instagram',utm_medium:'paid_social',utm_campaign:'trc_december',utm_content:'reel_01',utm_term:null},{id:'00000000-0000-0000-0000-000000000002',created_at:'2026-12-11',name:'Employer outreach',landing_path:'/companies',utm_source:'linkedin',utm_medium:'organic_social',utm_campaign:'hr_outreach',utm_content:null,utm_term:null}]} campaignError={false}/>;
}
