'use client';

import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { TrafficReport } from '@/lib/traffic-metrics';
import type { ArrivalReport } from '@/lib/campaign-arrivals';
import { campaignUrl, type Campaign } from '@/lib/admin-campaigns';
import { dayList, formatDay, rangeStart, ranges, warsawDay, type RangeKey, type Summary, type ChannelRow } from '@/lib/admin-analytics-view';

type Tab = 'overview' | 'campaigns' | 'enquiries' | 'details';
type Metric = 'sessions' | 'pageviews' | 'whatsapp' | 'enquiries';
type ArrivalRange = 'd1' | 'd7' | 'd30' | 'd90';
type Point = { day:string; sessions:number|null; pageviews:number|null; whatsapp:number|null; enquiries:number|null; attributed:number|null };
const nav: {id:Tab; label:string}[] = [{id:'overview',label:'Overview'},{id:'campaigns',label:'Tracked links'},{id:'enquiries',label:'Enquiries'},{id:'details',label:'Data & SEO'}];
const nf = new Intl.NumberFormat('en-GB');
const num = (value:number|null|undefined) => value==null?'—':nf.format(value);
const card = 'min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6';
const metricInfo: Record<Metric,{label:string;color:string;note:string}> = {
 sessions:{label:'Estimated visits',color:'#1544d8',note:'Estimated browser-tab sessions'},
 pageviews:{label:'Page views',color:'#0b1f33',note:'Consented page loads'},
 whatsapp:{label:'WhatsApp clicks',color:'#24805d',note:'Clicks, not sent messages'},
 enquiries:{label:'Recorded enquiries',color:'#df3f46',note:'Saved form records'},
};
const arrivalOptions: {key:ArrivalRange;label:string;days:number}[]=[{key:'d1',label:'Today',days:1},{key:'d7',label:'Last 7 days',days:7},{key:'d30',label:'Last 30 days',days:30},{key:'d90',label:'Last 90 days',days:90}];
const empty = {name:'',landing_path:'/companies',utm_source:'',utm_medium:'',utm_campaign:'',utm_content:'',utm_term:''};
const arrivalForRange = (r:RangeKey):ArrivalRange => r==='today'?'d1':r==='month30'?'d30':'d7';

function MetricCard({metric,value,active,onClick}:{metric:Metric;value:number|null;active:boolean;onClick:()=>void}){
 const m=metricInfo[metric];
 return <button type="button" aria-pressed={active} onClick={onClick} className={'relative min-w-0 overflow-hidden rounded-2xl border bg-white px-4 pb-4 pt-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1544d8] sm:px-5 '+(active?'border-[#1544d8] ring-1 ring-[#1544d8]/20':'border-slate-200 hover:border-slate-400')}>
  <span className="absolute inset-x-0 top-0 h-1" style={{background:m.color}} aria-hidden/>
  <span className="block text-xs font-semibold text-slate-600 sm:text-sm">{m.label}</span>
  <span className="mt-2 block text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">{num(value)}</span>
  <span className="mt-2 block text-xs leading-4 text-slate-500">{m.note}</span>
 </button>
}

function Trend({points,metric,selected,onSelect,coverage}:{points:Point[];metric:Metric;selected:string;onSelect:(day:string)=>void;coverage:string}){
 const m=metricInfo[metric];const max=Math.max(1,...points.map(p=>p[metric]??0));
 const tick=Math.max(1,Math.ceil(max/4));const ceiling=tick*4;
 const partial=points.some(p=>p[metric]==null);
 return <section className={card}>
  <div className="flex flex-wrap items-start justify-between gap-2">
   <div><h2 className="text-lg font-bold">Daily activity</h2><p className="mt-1 text-xs text-slate-500">Choose a metric above, then select a day for details.</p></div>
   <span className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"><span className="size-2.5 rounded-full" style={{background:m.color}} aria-hidden/>{m.label}</span>
  </div>
  <div className="mt-5 flex gap-2">
   <div className="flex shrink-0 flex-col justify-between pb-6 pt-0 text-right text-[11px] tabular-nums text-slate-500" aria-hidden>{[4,3,2,1,0].map(v=><span key={v}>{num(v*tick)}</span>)}</div>
   <div className="min-w-0 flex-1 overflow-x-auto">
    <div className="relative flex h-52 items-end gap-1 sm:gap-2" style={{minWidth:Math.max(0,points.length*31)}}>
     <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-6 top-2 flex flex-col justify-between">{[0,1,2,3,4].map(v=><span key={v} className="border-t border-dashed border-slate-200"/>)}</div>
     {points.map(p=><button type="button" key={p.day} title={formatDay(p.day,true)+': '+(p[metric]===null?'Not measured':num(p[metric]))} aria-label={formatDay(p.day,true)+': '+m.label+' '+(p[metric]===null?'not measured':num(p[metric]))} aria-pressed={selected===p.day} onClick={()=>onSelect(p.day)} className={'relative z-10 flex h-full min-w-0 flex-1 flex-col justify-end rounded-t-lg px-1 pb-0 focus-visible:outline-2 focus-visible:outline-[#1544d8] '+(selected===p.day?'bg-blue-50':'hover:bg-slate-50')}>
       <div className="mb-1 flex min-h-0 flex-1 items-end justify-center"><span className={'block w-full max-w-[48px] rounded-t-md '+(p[metric]===null?'border border-dashed border-slate-300 bg-slate-100':'')} style={{height:p[metric]===null?'9%':p[metric]===0?'2px':((p[metric]??0)/ceiling*100)+'%',backgroundColor:p[metric]===null?undefined:m.color,opacity:selected===p.day?1:0.77}}/></div>
       <span className={'h-5 truncate text-center text-[10px] tabular-nums '+(selected===p.day?'font-bold text-[#1544d8]':'text-slate-500')}>{points.length>14?p.day.slice(8):formatDay(p.day)}</span>
      </button>)}
    </div>
   </div>
  </div>
  {partial&&<p className="mt-3 text-xs text-slate-500">Dashed bars indicate days not measured, not zero.</p>}
  <p className="mt-2 text-xs text-slate-500">{coverage}</p>
 </section>
}

function Bars({title,subtitle,rows,loading=false,emptyMessage='No records in this period.',action}:{title:string;subtitle:string;rows:ChannelRow[];loading?:boolean;emptyMessage?:string;action?:React.ReactNode}){
 const total=rows.reduce((sum,x)=>sum+x.total,0);
 return <section className={card}><div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="text-lg font-bold">{title}</h2><p className="mt-1 text-xs text-slate-500">{subtitle}</p></div>{action}</div>
 {loading?<p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">Data unavailable.</p>:!total?<p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">{emptyMessage}</p>:<ul className="mt-5 space-y-4">{rows.filter(x=>x.total>0).slice(0,6).map((x,i)=><li key={x.name+":"+i}><div className="flex items-baseline justify-between gap-3"><span title={x.name} className="min-w-0 truncate text-sm font-semibold">{x.name}</span><span className="shrink-0 text-xs text-slate-500"><b className="text-sm tabular-nums text-[#0b1f33]">{num(x.total)}</b> · {(x.total/total*100).toFixed(0)}%</span></div><div className="mt-1.5 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full" style={{width:(x.total/total*100)+'%',background:i===0?'#1544d8':'#81bff0'}}/></div></li>)}</ul>}
 </section>
}

export type CampaignDraft = typeof empty;
export default function AdminDashboard({preview=false,previewCreate,summary,campaigns,campaignError,arrivals={state:'off'},traffic={state:'off'}}:{arrivals?:ArrivalReport;traffic?:TrafficReport;preview?:boolean;previewCreate?:(draft:CampaignDraft)=>Campaign;summary:Summary;campaigns:Campaign[];campaignError:boolean}){
 const today=summary.asOf??warsawDay(new Date());
 const [tab,setTab]=useState<Tab>('overview');
 const [range,setRange]=useState<RangeKey>('week');
 const [metric,setMetric]=useState<Metric>(traffic.state==='ready'?'pageviews':'enquiries');
 const [selected,setSelected]=useState(today);
 const [arrivalsRange,setArrivalsRange]=useState<ArrivalRange>('d7');
 const [historyRange,setHistoryRange]=useState('all');
 const [saved,setSaved]=useState(campaigns);
 const [draft,setDraft]=useState(empty);
 const [error,setError]=useState('');
 const [busy,setBusy]=useState(false);
 const [copied,setCopied]=useState('');
 const [showCreate,setShowCreate]=useState(false);
 const [query,setQuery]=useState('');
 const [refreshing,setRefreshing]=useState(false);
 const [signingOut,setSigningOut]=useState(false);
 const [signOutError,setSignOutError]=useState('');
 const start=rangeStart(range,today);
 const since=traffic.since?new Date(traffic.since):null;
 const launchDay=since&&Number.isFinite(since.getTime())?warsawDay(since):null;
 const trafficReady=traffic.state==='ready'&&!!launchDay&&launchDay<=today;
 const available=trafficReady && !!launchDay;
 const coverage=trafficReady&&since&&launchDay
  ? (start<=launchDay?'Partial measurement: traffic began '+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',dateStyle:'medium',timeStyle:'short'}).format(since)+' (Poland time).':'Consent-based traffic · Poland time.')
  : traffic.state==='unavailable'?'Traffic data unavailable.':'Website traffic has not been measured for this period.';
 const points=useMemo(()=>{
  const byDate=new Map(traffic.days?.map(x=>[x.day,x]));
  const leadDate=new Map(summary.days.map(x=>[x.day,x]));
  return dayList(start,today).map(day=>{
   const t=byDate.get(day),l=leadDate.get(day);
   const valid=available&&!!launchDay&&day>=launchDay;
   return {day,sessions:valid?(t?.sessions??0):null,pageviews:valid?(t?.pageviews??0):null,whatsapp:valid?(t?.whatsapp??0):null,enquiries:summary.leadError?null:(l?.total??0),attributed:summary.leadError?null:(l?.attributed??0)};
  })
 },[start,today,traffic.days,summary.days,summary.leadError,available,launchDay]);
 const totals=Object.fromEntries((Object.keys(metricInfo) as Metric[]).map(k=>[k,points.some(p=>p[k]!==null)?points.reduce((sum,p)=>sum+(p[k]??0),0):null])) as Record<Metric,number|null>;
 const selectedPoint=points.find(p=>p.day===selected)??points[points.length-1];
 const attributed=summary.leadError?null:points.reduce((sum,p)=>sum+(p.attributed??0),0);
 const sourceRows=summary.sourceRanges?.[range]??[];
 const measured=points.filter(x=>x.pageviews!==null).length;
 const arrivalMap=useMemo(()=>new Map(arrivals.rows?.map(x=>[x.id,x])),[arrivals.rows]);
 const arrivalReady=arrivals.state==='ready'&&!!arrivals.since&&arrivals.since<=today&&(!arrivals.asOf||arrivals.asOf===today)&&!campaignError;
 const countArrival=(id:string,r:ArrivalRange)=>arrivalReady?(arrivalMap.get(id)?.[r]??0):null;
 const overviewArrivalRange=arrivalForRange(range);
 const overviewArrivalLabel=arrivalOptions.find(r=>r.key===overviewArrivalRange)?.label;
 const arrivalRows=saved.map(c=>({name:c.name,total:countArrival(c.id,overviewArrivalRange)??0})).sort((a,b)=>b.total-a.total);
 const campaignResults=saved.filter(c=>[c.name,c.landing_path,c.utm_source,c.utm_medium,c.utm_campaign].some(v=>v.toLowerCase().includes(query.trim().toLowerCase())));
 const campaignTotal=arrivalReady?saved.reduce((n,c)=>n+(countArrival(c.id,arrivalsRange)??0),0):null;
 const campaignSourceMap=new Map<string,number>();
 for(const c of saved){const k=c.utm_source;campaignSourceMap.set(k,(campaignSourceMap.get(k)??0)+(countArrival(c.id,arrivalsRange)??0))}
 const campaignSources=[...campaignSourceMap].map(([name,total])=>({name,total})).sort((a,b)=>b.total-a.total);
 const historyMonths=summary.months.filter(x=>historyRange==='all'||x.month>=rangeHistoryStart(today,Number(historyRange)));
 const historyTotal=historyMonths.reduce((sum,x)=>sum+x.total,0);
 const historyAttributed=historyMonths.reduce((sum,x)=>sum+x.attributed,0);
 function chooseRange(next:RangeKey){setRange(next);setSelected(today);setArrivalsRange(arrivalForRange(next))}
 function chooseTab(next:Tab){setTab(next);setError('')}
 async function createCampaign(e:FormEvent){
  e.preventDefault();setError('');setBusy(true);
  try{
   if(preview){
    if(!previewCreate)throw new Error('This review cannot save campaigns.');
    const campaign=previewCreate(draft);setSaved(p=>[campaign,...p]);
   }else{
    const res=await fetch('/api/admin/campaigns',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(draft)});
    const json=await res.json();if(!res.ok)throw new Error(json.error||'Unable to save campaign');setSaved(p=>[json.campaign,...p]);
   }
   setDraft(empty);setShowCreate(false);
  }catch(e){setError(e instanceof Error?e.message:'Unable to save campaign')}finally{setBusy(false)}
 }
 async function copy(c:Campaign){try{await navigator.clipboard.writeText(campaignUrl(c));setCopied(c.id);setTimeout(()=>setCopied(''),1800)}catch{setError('Clipboard access unavailable. Select and copy the displayed link.')}}
 async function signOut(){
  setSigningOut(true);setSignOutError('');
  try{
    const response=await fetch('/api/admin/sign-out',{method:'POST'});
    const result=await response.json();
    if(result.cleared){window.location.assign('/workspace-8df75bdc2a/login'+(result.ok?'':'?signout=local-only'));return}
    setSignOutError('Could not sign out. Please try again.');
  }catch{setSignOutError('Could not reach the sign-out service. Please try again.')}
  finally{setSigningOut(false)}
 }
 const rangeButtons=<div className="inline-flex max-w-full flex-wrap gap-1 rounded-2xl bg-slate-100 p-1" role="group" aria-label="Analytics date range">{ranges.map(r=><button type="button" key={r.key} aria-pressed={range===r.key} onClick={()=>chooseRange(r.key)} className={'rounded-xl px-3 py-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-[#1544d8] sm:px-4 sm:text-sm '+(range===r.key?'bg-[#1544d8] text-white shadow-sm':'text-slate-600 hover:bg-white')}>{r.label}</button>)}</div>;
 return <div className="min-h-screen bg-[#f4f6f9]">
  <header className="border-b border-slate-200 bg-white">
   <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
    <div className="flex min-w-0 items-center gap-3"><img src="/branding/logo.svg" alt="Foreigners.pl" className="h-10 max-w-[145px] object-contain"/><span className="hidden h-7 w-px bg-slate-200 sm:block"/><span className="hidden text-xs font-semibold text-slate-500 sm:block">Private workspace</span></div>
    <div className="flex items-center gap-2"><span className={'rounded-full px-3 py-1.5 text-xs font-semibold '+(preview?'bg-amber-100 text-amber-800':'bg-emerald-50 text-emerald-800')}>{preview?'Sample data':'Private admin'}</span>{!preview&&<button type="button" disabled={signingOut} onClick={signOut} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50">{signingOut?'Signing out…':'Sign out'}</button>}</div>
   </div>
   <nav aria-label="Analytics navigation" className="mx-auto flex max-w-6xl flex-wrap gap-1 px-4 pb-3 sm:px-6">
    {nav.map(n=><button key={n.id} aria-current={tab===n.id?'page':undefined} type="button" onClick={()=>chooseTab(n.id)} className={'rounded-full px-4 py-2 text-xs font-bold sm:text-sm '+(tab===n.id?'bg-[#0b1f33] text-white':'text-slate-600 hover:bg-slate-100')}>{n.label}</button>)}
   </nav>
  </header>
  <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
   <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-[#1544d8]">Foreigners.pl / Analytics</p><h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{nav.find(n=>n.id===tab)?.label}</h1><p className="mt-1 text-sm text-slate-500">{tab==='overview'?'Website performance at a glance.':tab==='campaigns'?'Create and compare UTM links.':tab==='enquiries'?'Recorded forms, channels and history.':'Understand coverage and monitoring.'}</p></div>
    <button disabled={refreshing} onClick={()=>{setRefreshing(true);window.location.reload()}} type="button" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400 disabled:opacity-60">{refreshing?'Refreshing…':'Refresh ↻'}</button></div>
   {signOutError&&<div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">{signOutError}</div>}
   {preview&&<div role="status" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"><strong>Private preview.</strong> All figures and links are fictional sample data. Nothing is written to production.</div>}
   {(tab==='overview'||tab==='enquiries')&&<div className="mb-5 flex flex-wrap items-center justify-between gap-3">{rangeButtons}<p className="text-xs font-medium text-slate-500">{formatDay(start)} – {formatDay(today,true)} · Poland time</p></div>}
   {tab==='overview'&&<div className="space-y-5">
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{(['sessions','pageviews','whatsapp','enquiries'] as Metric[]).map(k=><MetricCard key={k} metric={k} value={totals[k]} active={metric===k} onClick={()=>setMetric(k)}/>)}</div>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_285px]">
      <Trend points={points} metric={metric} selected={selectedPoint.day} onSelect={setSelected} coverage={metric==='enquiries'?(summary.leadError?'Enquiry data unavailable.':'Recorded form rows · Poland time.'):coverage}/>
      <section className={card}><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Day details</p><h2 className="mt-1 text-xl font-bold">{selectedPoint.day===today?'Today · ':''}{formatDay(selectedPoint.day)}</h2><div className="mt-4 space-y-3">{(['sessions','pageviews','whatsapp','enquiries'] as Metric[]).map(k=><div key={k} className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5"><span className="text-xs font-medium text-slate-600">{metricInfo[k].label}</span><strong className="text-lg tabular-nums">{num(selectedPoint[k])}</strong></div>)}</div><p className="mt-3 text-xs text-slate-500">{selectedPoint.day===launchDay?'Traffic tracking started partway through this day.':'A dash means unmeasured or unavailable.'}</p></section>
    </div>
    <div className="grid gap-4 lg:grid-cols-2">
     <Bars title="Top tracked links" subtitle={'Consented arrivals · '+overviewArrivalLabel+(range==='month'?' (separate period)':'')} rows={arrivalRows} loading={!arrivalReady} emptyMessage="No consented arrivals measured." action={<button className="text-xs font-semibold text-[#1544d8] hover:underline" onClick={()=>chooseTab('campaigns')}>All links →</button>}/>
     <Bars title="Enquiry sources" subtitle="Recorded form rows by UTM source · selected period" rows={sourceRows} loading={summary.leadError||!summary.sourceRanges} action={<button className="text-xs font-semibold text-[#1544d8] hover:underline" onClick={()=>chooseTab('enquiries')}>Details →</button>}/>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600"><span>{trafficReady?measured+' of '+points.length+' days measured · '+coverage:coverage}</span><button onClick={()=>chooseTab('details')} className="font-semibold text-[#1544d8]">How we count →</button></div>
   </div>}
   {tab==='campaigns'&&<div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap items-center gap-1 rounded-2xl bg-slate-100 p-1" role="group" aria-label="Campaign arrivals date range">{arrivalOptions.map(r=><button key={r.key} type="button" aria-pressed={arrivalsRange===r.key} onClick={()=>setArrivalsRange(r.key)} className={'rounded-xl px-3 py-2 text-xs font-bold '+(arrivalsRange===r.key?'bg-[#1544d8] text-white shadow-sm':'text-slate-600 hover:bg-white')}>{r.label}</button>)}</div><button type="button" onClick={()=>{setError('');setShowCreate(x=>!x)}} className="rounded-xl bg-[#1544d8] px-4 py-2.5 text-sm font-semibold text-white">{showCreate?'Close':'＋ Create tracked link'}</button></div>
    <div className="grid grid-cols-2 gap-3"><div className={card}><p className="text-sm font-semibold text-slate-600">Saved links</p><p className="mt-2 text-3xl font-bold tabular-nums">{campaignError?'—':num(saved.length)}</p></div><div className={card}><p className="text-sm font-semibold text-slate-600">Consented arrivals</p><p className="mt-2 text-3xl font-bold tabular-nums">{num(campaignTotal)}</p><p className="mt-1 text-xs text-slate-500">{arrivalOptions.find(r=>r.key===arrivalsRange)?.label} · saved links</p></div></div>
    <Bars title="Tracked link sources" subtitle="Consented arrivals from registered links only · selected campaign period" rows={campaignSources} loading={!arrivalReady} emptyMessage="No consented arrivals measured."/>
    {showCreate&&<form onSubmit={createCampaign} className={card}><h2 className="text-lg font-bold">Create tracked link</h2><p className="mt-1 text-sm text-slate-500">Use a separate link for each channel, post or partner.</p><div className="mt-5 grid gap-4 sm:grid-cols-2">{([{key:'name',label:'Campaign name',hint:'e.g. Instagram bio',req:true},{key:'landing_path',label:'Landing page',hint:'/companies',req:true},{key:'utm_source',label:'Source',hint:'instagram',req:true},{key:'utm_medium',label:'Medium',hint:'paid_social',req:true},{key:'utm_campaign',label:'Campaign tag',hint:'trc_january',req:true},{key:'utm_content',label:'Content tag (optional)',hint:'reel_01',req:false},{key:'utm_term',label:'Search term (optional)',hint:'work_permit',req:false}] as const).map(x=><label key={x.key} className="block text-sm font-semibold">{x.label}<input required={x.req} value={draft[x.key]} pattern={x.key.startsWith('utm_')?'[a-zA-Z0-9_.\\-]+':undefined} maxLength={x.key==='landing_path'?512:x.key==='name'?120:100} onChange={e=>setDraft(p=>({...p,[x.key]:e.target.value}))} placeholder={x.hint} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal"/></label>)}</div><p className="mt-3 text-xs text-slate-500">Never put names, emails or client identifiers in UTM parameters.</p><button disabled={busy||campaignError} className="mt-4 rounded-lg bg-[#1544d8] px-5 py-3 text-sm font-semibold text-white disabled:opacity-50">{busy?'Saving…':'Create campaign link'}</button></form>}
    {error&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    <section className={card}><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Campaign registry</h2><p className="mt-1 text-xs text-slate-500">{arrivalReady?'Measured since '+arrivals.since+' · Poland time. Earlier dates were not tracked.':'Arrival data unavailable or not yet enabled.'}</p></div><input type="search" aria-label="Search campaigns" placeholder="Search links…" value={query} onChange={e=>setQuery(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm sm:w-56"/></div>
     {campaignError?<p className="mt-4 text-sm text-red-700">Campaign storage unavailable.</p>:<div className="mt-5 grid gap-3 sm:grid-cols-2">{campaignResults.map(c=><article key={c.id} className="min-w-0 rounded-xl border border-slate-200 p-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="break-words text-sm font-bold">{c.name}</h3><p className="mt-1 break-all text-xs text-slate-500">{c.utm_source} / {c.utm_medium}</p></div><div className="shrink-0 text-right"><p className="text-2xl font-bold tabular-nums">{num(countArrival(c.id,arrivalsRange))}</p><p className="text-[10px] text-slate-500">arrivals</p></div></div><p className="mt-3 break-all text-xs text-slate-500">{c.landing_path}</p><div className="mt-3 flex items-center gap-2"><input aria-label={c.name+' campaign URL'} readOnly value={campaignUrl(c)} onFocus={e=>e.target.select()} className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-xs text-slate-600"/><button type="button" onClick={()=>copy(c)} className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold">{copied===c.id?'Copied ✓':'Copy link'}</button></div></article>)}</div>}
     {!campaignError&&!campaignResults.length&&<p className="mt-4 text-sm text-slate-500">{saved.length?'No matching links.':'Create your first campaign above.'}</p>}
     <p className="mt-4 text-xs text-slate-500">Arrivals require analytics consent; repeat opens within 30 minutes may count once. They are not social app clicks or unique visitors. Campaign enquiries and sales are not linked.</p>
    </section>
   </div>}
   {tab==='enquiries'&&<div className="space-y-5">
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3"><div className={card}><p className="text-sm font-semibold text-slate-600">Recorded forms</p><p className="mt-2 text-3xl font-bold tabular-nums">{num(totals.enquiries)}</p></div><div className={card}><p className="text-sm font-semibold text-slate-600">With UTM source</p><p className="mt-2 text-3xl font-bold tabular-nums">{num(attributed)}</p></div><div className={card+' col-span-2 lg:col-span-1'}><p className="text-sm font-semibold text-slate-600">Source coverage</p><p className="mt-2 text-3xl font-bold tabular-nums">{attributed!==null&&totals.enquiries?((attributed/totals.enquiries)*100).toFixed(1)+'%':'—'}</p><p className="mt-1 text-xs text-slate-500">Share of form rows with a UTM source</p></div></div>
    <div className="grid gap-4 lg:grid-cols-2"><Trend points={points} metric="enquiries" selected={selectedPoint.day} onSelect={setSelected} coverage={summary.leadError?'Data unavailable.':'Saved form rows, not verified clients.'}/><Bars title="Enquiry sources" subtitle="Selected period" rows={sourceRows} loading={summary.leadError||!summary.sourceRanges}/></div>
    <Bars title="Historical enquiry sources" subtitle="All available recorded form rows · independent of the selected period" rows={summary.sources} loading={summary.leadError}/>
    <section className={card}><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Monthly enquiry history</h2><p className="mt-1 text-xs text-slate-500">Recorded forms and tagged sources · Poland time</p></div><label className="text-sm text-slate-600">History <select value={historyRange} onChange={e=>setHistoryRange(e.target.value)} className="ml-1 rounded-lg border border-slate-200 bg-white px-2 py-2"><option value="all">All recorded months</option><option value="3">Last 3 months</option><option value="6">Last 6 months</option></select></label></div>{summary.leadError?<p className="mt-3 text-sm text-slate-500">Data unavailable.</p>:<><p className="my-4 text-sm text-slate-600"><strong>{num(historyTotal)}</strong> records · <strong>{num(historyAttributed)}</strong> tagged</p>{historyMonths.length?<div className="overflow-x-auto"><table className="w-full min-w-[320px] text-left text-sm"><thead className="border-b border-slate-200 text-xs text-slate-500"><tr><th scope="col" className="p-2">Month</th><th scope="col" className="p-2 text-right">Forms</th><th scope="col" className="p-2 text-right">With UTM</th></tr></thead><tbody>{[...historyMonths].reverse().map(x=><tr key={x.month} className="border-b border-slate-100"><th scope="row" className="p-2 font-medium">{formatMonth(x.month)}</th><td className="p-2 text-right tabular-nums">{num(x.total)}</td><td className="p-2 text-right tabular-nums">{num(x.attributed)}</td></tr>)}</tbody></table></div>:<p className="text-sm text-slate-500">No recorded enquiry rows in this period.</p>}</>}</section>
   </div>}
   {tab==='details'&&<div className="grid gap-4 md:grid-cols-2">
    <section className={card}><h2 className="text-lg font-bold">Measurement status</h2><dl className="mt-4 space-y-4">{[{label:'Website traffic',status:trafficReady?'Measuring with consent':traffic.state==='unavailable'?'Unavailable':'Not enabled',note:'Daily page views, estimated browser-tab visits and WhatsApp clicks. '+coverage},{label:'Tracked link arrivals',status:arrivalReady?'Measuring with consent':'Unavailable / not enabled',note:'Registered UTM links only; not external platform clicks.'},{label:'Recorded enquiries',status:summary.leadError?'Unavailable':'Available',note:summary.first&&summary.last?'Recorded rows from '+formatDay(warsawDay(new Date(summary.first)),true)+' to '+formatDay(warsawDay(new Date(summary.last)),true)+'.':'No recorded form rows.'}].map(x=><div key={x.label} className="border-b border-slate-100 pb-3"><dt className="font-semibold">{x.label}</dt><dd className="mt-1 text-sm font-semibold text-[#1544d8]">{x.status}</dd><dd className="mt-1 text-xs leading-5 text-slate-500">{x.note}</dd></div>)}</dl></section>
    <section className={card}><h2 className="text-lg font-bold">Not collected in this dashboard</h2><ul className="mt-4 space-y-3 text-sm text-slate-600">{['Hourly traffic and peak hours','Most visited pages and referrer breakdown','Unique people, qualified leads and sales conversion','Google Search Console and ChatGPT visibility (separate monitoring)'].map(x=><li key={x} className="flex gap-2"><span aria-hidden className="text-slate-400">—</span>{x}</li>)}</ul><p className="mt-5 text-xs leading-5 text-slate-500">No individual visitor histories, raw referrers or personal lead details are shown. A WhatsApp click is not a sent message; totals are separate, not a customer funnel.</p></section>
   </div>}
   <footer className="mt-8 border-t border-slate-200 py-4 text-xs text-slate-500">Foreigners.pl · Private analytics workspace · No personal lead details displayed</footer>
  </main>
 </div>
}
function formatMonth(month:string){return new Intl.DateTimeFormat('en-GB',{month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(month+'-01T12:00:00Z'))}
function rangeHistoryStart(today:string,months:number){const d=new Date(today.slice(0,7)+'-01T12:00:00Z');d.setUTCMonth(d.getUTCMonth()-months+1);return d.toISOString().slice(0,7)}
