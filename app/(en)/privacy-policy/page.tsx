import PrivacyPolicyContent from './PrivacyPolicyContent';
export default function PrivacyPolicyPage() {
 return <PrivacyPolicyContent campaignAnalyticsEnabled={process.env.VERCEL_ENV==='production' && process.env.FPL_CAMPAIGN_ARRIVALS==='enabled'} />;
}
