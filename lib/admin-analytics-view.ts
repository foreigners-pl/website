export type RangeKey = 'today' | 'week' | 'month30' | 'month';
export type ChannelRow = {name: string; total: number};
export type Summary = {
  asOf?: string;
  days: {day: string; total: number; attributed: number}[];
  months: {month: string; total: number; attributed: number}[];
  sources: ChannelRow[];
  sourceRanges?: Record<RangeKey, ChannelRow[]>;
  first: string | null;
  last: string | null;
  leadError: boolean;
};
export const ranges: {key: RangeKey; label: string; days?: number}[] = [
  {key:'today',label:'Today',days:1},
  {key:'week',label:'Last 7 days',days:7},
  {key:'month30',label:'Last 30 days',days:30},
  {key:'month',label:'This month'},
];
export const warsawDay = (date: Date) => new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
export function shiftDay(day: string, offset: number) {
  const date = new Date(day+'T12:00:00Z');
  date.setUTCDate(date.getUTCDate()+offset);
  return date.toISOString().slice(0,10);
}
export function rangeStart(key: RangeKey, today: string) {
  return key==='month' ? today.slice(0,7)+'-01' : shiftDay(today, -(ranges.find(r=>r.key===key)?.days??7)+1);
}
export function dayList(from:string,to:string) {
  const days:string[]=[];
  for(let day=from; day<=to && days.length<31; day=shiftDay(day,1)) days.push(day);
  return days;
}
export function formatDay(day:string, year=false) {
  return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',...(year?{year:'numeric'}:{}),timeZone:'UTC'}).format(new Date(day+'T12:00:00Z'));
}
// Legacy enquiry sources are free-form; never surface arbitrary text that may contain personal data.
const sourceNames: Record<string,string> = {
  instagram:'Instagram', facebook:'Facebook', meta:'Meta', google:'Google', tiktok:'TikTok',
  linkedin:'LinkedIn', whatsapp:'WhatsApp', bing:'Bing', chatgpt:'ChatGPT', perplexity:'Perplexity',
  email:'Email', newsletter:'Newsletter', referral:'Referral', partner:'Partner', direct:'Direct',
  youtube:'YouTube', twitter:'X / Twitter', x:'X / Twitter', organic:'Organic', website:'Website'
};
export function safeEnquirySource(value:string|null) {
  if(!value?.trim())return 'Unattributed';
  return Object.hasOwn(sourceNames,value.trim().toLowerCase()) ? sourceNames[value.trim().toLowerCase()] : 'Other tagged sources';
}
export function channelRows(map:Map<string,number>):ChannelRow[] {
  return [...map].map(([name,total])=>({name,total})).sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name));
}
