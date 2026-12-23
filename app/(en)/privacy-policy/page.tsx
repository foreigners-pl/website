import { trafficEnabled } from '@/lib/traffic-server';
import PrivacyPolicyContent from './PrivacyPolicyContent';
export default function PrivacyPolicyPage() {
 return <PrivacyPolicyContent trafficAnalyticsEnabled={trafficEnabled()} campaignAnalyticsEnabled={process.env.VERCEL_ENV==='production' && process.env.FPL_CAMPAIGN_ARRIVALS==='enabled'} />;
}
