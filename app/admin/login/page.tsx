import { redirect } from 'next/navigation';
import { authorizedAdmin,isProduction } from '@/lib/admin-auth';
import AdminLogin from '@/components/admin/AdminLogin';
export const dynamic='force-dynamic';
export default async function LoginPage(){if(await authorizedAdmin()) redirect('/admin/analytics');return <AdminLogin preview={!isProduction()}/>;}
