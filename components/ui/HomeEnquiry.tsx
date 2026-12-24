'use client';
import { SERVICE_CATEGORY_LABELS } from '@/lib/content/shared/service-categories';
import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EnquiryTouchFeedback } from './EnquiryTouchFeedback';
import { EnquiryProgress, type EnquiryCrumb } from './EnquiryProgress';

interface Option { id: string; label: string; sublabel?: string; icon: React.ReactNode }
const SERVICES: Option[] = [
  {
    id: 'immigration',
    label: SERVICE_CATEGORY_LABELS.immigration,
    sublabel: 'TRC / Karta Pobytu, PRC, visa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
      </svg>
    ),
  },
  {
    id: 'driving',
    label: SERVICE_CATEGORY_LABELS.driving,
    sublabel: 'Exchange your foreign driving licence',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
  {
    id: 'language',
    label: SERVICE_CATEGORY_LABELS.language,
    sublabel: 'Polish courses, certified translation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
      </svg>
    ),
  },
  {
    id: 'business',
    label: SERVICE_CATEGORY_LABELS.business,
    sublabel: 'Company setup, accounting, consulting',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    id: 'studies',
    label: SERVICE_CATEGORY_LABELS.studies,
    sublabel: 'University admission, student visa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    id: 'other',
    label: SERVICE_CATEGORY_LABELS.other,
    sublabel: 'Something not listed above',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
  },
];



function OptionButton({
  option,
  onClick,
  selected = false,
}: {
  option: Option;
  onClick: () => void;
  selected?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full flex items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-[12px] border bg-white text-left transition-all duration-150 motion-reduce:transition-none active:scale-[0.98] motion-reduce:active:scale-100 ${
        selected
          ? 'border-primary bg-red-50/70 shadow-[0_0_0_1px_rgba(171,22,4,0.18)]'
          : 'border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-primary hover:bg-red-50/40'
      }`}
    >
      <span className="flex-shrink-0 w-9 h-9 rounded-[10px] bg-red-50 flex items-center justify-center text-primary transition-colors duration-150">
        {option.icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-semibold text-gray-800 leading-tight">{option.label}</span>
        {option.sublabel && (
          <span className="block text-xs text-gray-600 mt-0.5 leading-tight">{option.sublabel}</span>
        )}
      </span>
      {selected ? (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-primary flex-shrink-0">
          <path strokeLinecap="round" strokeLinejoin="round" d="m4 10 4 4 8-8" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-gray-300 flex-shrink-0">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      )}
    </button>
  );
}

function BackButton({ onClick, disabled = false }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-primary transition-colors duration-150 mb-4 disabled:cursor-wait disabled:opacity-60"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
      </svg>
      Back
    </button>
  );
}



type Answer = { id: string; label: string };
type Answers = Record<string, Answer>;
type Question = { id: string; title: string; label: string; options?: Answer[]; kind?: 'country' | 'text' };
type Stage = 'questions' | 'preparing' | 'summary' | 'email-success';
const make = (id: string, title: string, label: string, choices: [string, string][]): Question => ({
  id, title, label, options: [...choices.map(([id, label]) => ({ id, label })), { id: 'not-sure', label: 'Not sure' }]
});
const yesNo: [string, string][] = [['yes','Yes'],['no','No']];
const q = {
  need: make('need','What do you need help with?','Residence service',[
    ['trc','First TRC (temporary residence card)'],['extension','TRC extension'],['delayed','Delayed TRC case'],
    ['refusal','Refusal / appeal'],['permanent','Permanent residence'],['citizenship','Citizenship'],['visa','Visa help']]),
  expiry: make('expiry','When does your current visa or permit expire?','Visa / permit expiry',[
    ['expired','Already expired'],['within30','Within 30 days'],['1-3months','In 1–3 months'],['later','Later than 3 months'],
    ['applied','Already applied'],['none','No current visa or permit']]),
  reason: make('reason','What is your reason for staying in Poland?','Reason for stay',[
    ['work','Work'],['studies','Studies'],['family','Family'],['business','Business'],['other','Other']]),
  letter: make('letter','Have you received a refusal or another official letter?','Official correspondence',[
    ['refusal','Refusal decision'],['letter','Other official letter'],['no','No']]),
  country: {id:'country', title:'Which country issued your driving licence?', label:'Issuing country', kind:'country'} as Question,
  valid: make('valid','Is your driving licence still valid?','Licence validity',yesNo),
  residence: make('residence','Are you legally residing in Poland?','Legal residence in Poland',yesNo),
  language: make('language','What do you need?','Language service',[['course','Polish course'],['translation','Translation']]),
  level: make('level','What is your current Polish level?','Polish level',[['beginner','Complete beginner'],['a1-a2','A1–A2'],['b1-b2','B1–B2'],['c1','C1 or above']]),
  format: make('format','How would you like to study?','Course format',[['online','Online'],['in-person','In person'],['either','Either']]),
  document: make('document','What type of document needs translating?','Document type',[['civil','Civil documents'],['education','Education documents'],['legal','Legal documents'],['licence','Driving licence'],['other','Other']]),
  deadline: make('deadline','When do you need the translation?','Translation deadline',[['48h','Within 48 hours'],['week','Within a week'],['later','Later']]),
  business: make('business','Are you starting or running a business?','Business stage',[['new','Starting a new business'],['existing','Existing business']]),
  structure: make('structure','What type of business?','Business type',[['sole','Sole trader (JDG)'],['spzoo','Sp. z o.o.'],['other','Other']]),
  accounting: make('accounting','Do you need accounting assistance?','Accounting assistance',yesNo),
  whereabouts: make('whereabouts','Where are you currently?','Current location',[['poland','In Poland'],['abroad','Abroad']]),
  degree: make('degree','What level of study are you interested in?','Study level',[['bachelor','Bachelor’s'],['master','Master’s'],['doctorate','Doctorate'],['other','Other']]),
  start: make('start','When would you like to start studying?','Intended start',[['next','Next intake'],['6months','Within 6 months'],['later','Later']]),
  description: {id:'description',title:'Tell us briefly what you need help with',label:'Description',kind:'text'} as Question,
  urgency: make('urgency','How urgent is your enquiry?','Urgency',[['today','Today'],['week','This week'],['flexible','Flexible']])
};
function questions(service: string, answers: Answers): Question[] {
  switch (service) {
    case 'immigration':
      return [q.need,q.expiry,...(answers.need?.id === 'citizenship' ? [] : [q.reason]),...(answers.need?.id === 'refusal' ? [] : [q.letter])];
    case 'driving': return [q.country,q.valid,q.residence];
    case 'language':
      return [q.language,...(answers.language?.id === 'course' ? [q.level,q.format] : answers.language?.id === 'translation' ? [q.document,q.deadline] : [])];
    case 'business': return [q.business,q.structure,q.accounting];
    case 'studies': return [q.whereabouts,q.degree,q.start];
    case 'other': return [q.description,q.urgency];
    default: return [];
  }
}
const regions = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ');
function getCountries(): Answer[] {
  const names = new Intl.DisplayNames(['en'],{type:'region'});
  return regions.map(id=>({id,label:names.of(id) || id})).sort((a,b)=>a.label.localeCompare(b.label,'en'));
}
function record(event: string, params: Record<string,string|number>) {
  // Existing optional GA4 hook. Only enumerated IDs are ever passed; no free text or contact data.
  if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') (window as any).gtag('event',event,params);
}
const transitionFirst: Record<string, string> = {
  immigration:'Opening immigration options…',driving:'Loading licence options…',language:'Loading language services…',
  business:'Opening business services…',studies:'Loading study options…',other:'Opening a space for your question…'
};
const transitionNext: Record<string,string> = {
  immigration:'Noting your residence choice…',driving:'Getting the driving steps ready…',
  language:'Getting your language options ready…',business:'Lining up company options…',studies:'Getting student services ready…'
};
const choiceIcon = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
const fee = 'First enquiry is free. Legal consultations are paid, with the fee agreed before booking.';
const urgentText = 'Deadlines may apply. Message us today.';
const docLists: Record<string,string[]> = {
  trc:['Passport','Current visa or previous residence document, if applicable','Documents showing your purpose of stay','Recent biometric photo','Evidence of insurance, income or accommodation, where applicable'],
  delayed:['Existing application confirmation (e.g. MOS UPO)','Case reference, if available','Official correspondence and date received','Previous supporting documents'],
  driving:['Existing foreign driving licence','Identity document','Evidence of residence in Poland or qualifying studies','Recent photo','Sworn Polish translation, if required']
};
const cardClass = 'fpl-enquiry bg-white rounded-[14px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)] border border-[#E2E8F0] overflow-hidden flex flex-col h-[min(640px,85svh)] sm:h-[640px]';
const scrollClass = 'min-h-0 flex-1 overflow-y-auto overscroll-auto';
const inputClass = 'w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white text-gray-800 placeholder-gray-500 outline-none focus:border-primary transition-colors duration-150';
const waClass = 'flex min-h-11 w-full items-center justify-center rounded-xl bg-[#25d366] px-4 py-3.5 text-sm font-bold text-navy tracking-wide transition-all duration-150 hover:shadow-[0_4px_20px_rgba(37,211,102,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy motion-reduce:transition-none';

export default function HomeEnquiry({enquiryNavigation}: {enquiryNavigation?: React.ReactNode}) {
  const [service,setService] = useState('');
  const [answers,setAnswers] = useState<Answers>({});
  const [index,setIndex] = useState(0);
  const [stage,setStage] = useState<Stage>('questions');
  const [pending,setPending] = useState<string|null>(null);
  const [direction,setDirection] = useState<1|-1>(1);
  const [progress,setProgress] = useState(0);
  const [city,setCity] = useState('');
  const [countryQuery,setCountryQuery] = useState('');
  const [description,setDescription] = useState('');
  const [emailOpen,setEmailOpen] = useState(false);
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [emailError,setEmailError] = useState('');
  const [sending,setSending] = useState(false);
  const lock = useRef(false);
  const emailLock = useRef(false);
  const timers = useRef<number[]>([]);
  const played = useRef(false);
  const used = useRef(new Set<string>());
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const flow = questions(service,answers);
  const current = index > 0 ? flow[index-1] : undefined;
  const serviceLabel = SERVICES.find(s=>s.id===service)?.label || '';
  const selectedSub = answers.need?.label || answers.language?.label || '';
  const rows = flow.filter(item=>answers[item.id]?.label).map(item=>({question:item,answer:answers[item.id]}));
  const urgent = service==='immigration' && (['expired','within30'].includes(answers.expiry?.id) || answers.need?.id==='refusal' || answers.letter?.id==='refusal');
  const documents = service==='driving' ? docLists.driving : service==='immigration' && ['trc','extension'].includes(answers.need?.id) ? docLists.trc : service==='immigration' && answers.need?.id==='delayed' ? docLists.delayed : undefined;
  const finalLines = ['Service selected: '+serviceLabel+(selectedSub?' — '+selectedSub:''),'Preparing your WhatsApp message','Ready to send to our team'];
  const skip = () => Boolean(reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function clear() {
    timers.current.forEach(window.clearTimeout);
    timers.current=[];
    lock.current=false;
  }
  useEffect(()=>()=>{timers.current.forEach(window.clearTimeout);},[]);
  useLayoutEffect(()=>{
    const scroll = root.current?.querySelector<HTMLElement>('[data-enquiry-scroll]');
    scroll?.scrollTo({top:0,behavior:'instant'});
    const el = root.current?.querySelector<HTMLElement>(pending!==null?'[data-question-transition]':'[data-current-heading]');
    if(el && (index!==0 || stage!=='questions')) {
      if(pending===null) {el.tabIndex=-1; el.focus({preventScroll:true});}
      if(window.matchMedia('(max-width: 639px)').matches) {
        const top=el.getBoundingClientRect().top;
        if(top<88 || top>window.innerHeight-180) window.scrollTo({top:Math.max(0,window.scrollY+top-88),behavior:'instant'});
      }
    }
  },[index,stage,pending]);
  function after(ms:number,fn:()=>void){timers.current.push(window.setTimeout(fn,ms));}
  function transition(nextIndex:number,nextService:string,nextFlow:Question[],commit:()=>void) {
    if(lock.current) return;
    lock.current=true;
    const finish=()=>{commit();setDirection(1);setIndex(nextIndex);setPending(null);if(skip())lock.current=false;else after(190,()=>{lock.current=false;});};
    if(skip()){finish();return;}
    const candidates = [
      index===0?transitionFirst[nextService]:index===1?transitionNext[nextService]:'',
      ...(nextIndex===nextFlow.length?['Almost there…','Building your summary…']:[]),
      'Noting your choice…','Tailoring your options…','Preparing your next step…','Putting your answers together…'
    ];
    const line=candidates.find(v=>v&&!used.current.has(v))||'';
    if(line)used.current.add(line);
    setPending(line);
    after(1200,finish);
  }
  function params(s:string,a:Answers) {
    return {service:s,subservice:a.need?.id||a.language?.id||'',timeline:a.deadline?.id||a.urgency?.id||a.start?.id||''};
  }
  function finishSummary(s:string,a:Answers) {
    const show=()=>{setProgress(3);setStage('summary');lock.current=false;record('questionnaire_summary_shown',params(s,a));};
    if(played.current || skip()) {played.current=true;show();return;}
    played.current=true;setProgress(1);setStage('preparing');lock.current=true;
    after(600,()=>setProgress(2));after(1200,()=>setProgress(3));after(1800,show);
  }
  useEffect(()=>{
    if(stage==='preparing'&&reduced){clear();setProgress(3);setStage('summary');record('questionnaire_summary_shown',params(service,answers));}
  // The existing final animation is skipped if the preference changes mid-transition.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[reduced,stage]);
  function selectService(s:Option) {
    const nextAnswers=s.id===service?answers:{};
    transition(1,s.id,questions(s.id,nextAnswers),()=>{
      if(s.id!==service){setAnswers({});setDescription('');setCountryQuery('');}
      setService(s.id);
      record('questionnaire_started',{service:s.id});
    });
  }
  function selectAnswer(a:Answer) {
    if(!current||lock.current)return;
    const next={...answers};
    const changed=next[current.id]?.id!==a.id || next[current.id]?.label!==a.label;
    if(changed) {
      flow.slice(index).forEach(item=>delete next[item.id]);
      // Remove answers from routes which no longer exist, even after repeated navigation.
      next[current.id]=a;
      const valid=new Set(questions(service,next).map(item=>item.id));
      Object.keys(next).forEach(key=>{if(!valid.has(key))delete next[key];});
    } else next[current.id]=a;
    const nextFlow=questions(service,next);
    const commit=()=>{
      setAnswers(next);
      record('questionnaire_step',{step_number:index+1,step_1:service,step_2:next.need?.id||next.language?.id||'',question_id:current.id,answer_id:current.kind==='text'?(a.label?'provided':'skipped'):a.id});
    };
    if(index>=nextFlow.length){lock.current=true;commit();finishSummary(service,next);}
    else transition(index+1,service,nextFlow,commit);
  }
  function goTo(target:number) {
    if(emailLock.current)return;
    clear();setPending(null);setDirection(-1);setIndex(target);setStage('questions');setEmailOpen(false);
    setEmailError('');
    if(target===1 && service==='driving')setCountryQuery('');
    if(service==='other' && target===1)setDescription(answers.description?.label||'');
  }
  const crumbs: EnquiryCrumb[] = index>0 ? [{step:1,label:serviceLabel},...flow.slice(0,index-1).filter(item=>answers[item.id]?.label).map((item)=>({step:flow.indexOf(item)+2,label:item.kind==='text'?'Description added':answers[item.id].label}))] : [];
  const details = rows.map(({question,answer})=>'• '+question.label+': '+answer.label);
  const message = ['Hi foreigners.pl team!','', '• Service: '+serviceLabel,...details,...(city?['• Preferred city: '+city]:[]),'','Could you tell me more about the process and pricing?'].join('\n');
  const waUrl='https://wa.me/48736286264?text='+encodeURIComponent(message);
  function recordWhatsAppClick(){
    record('questionnaire_submitted',params(service,answers));
    record('questionnaire_whatsapp_clicked',params(service,answers));
    // Global consent-aware WhatsApp anchor listener remains responsible for actual traffic counting.
  }
  async function sendEmail(){
    if(emailLock.current)return;
    if(!name.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {setEmailError('Please enter your name and a valid email address.');return;}
    emailLock.current=true;setSending(true);setEmailError('');
    try{
      const response=await fetch('/api/questionnaire-email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.trim(),email:email.trim(),service:serviceLabel,subservice:selectedSub,location:city,comments:details.join('\n')})});
      if(response.ok)setStage('email-success');
      else setEmailError('We could not confirm your email enquiry. Try again, or message us on WhatsApp.');
    }catch{setEmailError('We could not confirm your email enquiry. Try again, or message us on WhatsApp.');}
    finally{emailLock.current=false;setSending(false);}
  }
  const countryOptions = current?.kind==='country' ? getCountries().filter(c=>c.label.toLowerCase().includes(countryQuery.toLowerCase().trim())) : [];
  const visibleCountries = countryQuery.trim() ? countryOptions : countryOptions.slice(0,12);
  const badge=<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4"><svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>Free initial enquiry</span>;
  return (
    <EnquiryTouchFeedback>
      <div ref={root}>
        <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{stage==='preparing'?finalLines[progress-1]:stage==='summary'?'Your enquiry summary is ready. Continue on WhatsApp or edit answers.':stage==='email-success'?'Email enquiry sent.':pending===null?'':pending||'Next question loading.'}</span>
        <div className={cardClass}>
          <div className="h-1 w-full bg-primary shrink-0"/>
          <div data-enquiry-scroll className={scrollClass+' '+(stage==='questions'&&index===0?'p-3 sm:p-5':'p-4 sm:p-6')}>
            {stage==='questions' ? <>
              <EnquiryProgress current={index+1} total={service==='language'&&!answers.language?4:Math.max(1,flow.length+1)} label={current?.label||'Service'} crumbs={crumbs} onJump={step=>goTo(step-1)} hideOnFirstStep/>
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div key={index+':'+(current?.id||'service')} className="fpl-enquiry-step" initial={reduced?false:{opacity:0,x:direction*28}} animate={{opacity:1,x:0}} transition={{duration:reduced?0:0.19,ease:[0.22,1,0.36,1]}}>
                  {pending!==null ? <div data-question-transition className="flex min-h-[300px] flex-col items-center justify-center gap-4 px-3 text-center text-sm font-semibold text-navy"><span aria-hidden="true" className="fpl-enquiry-spinner size-12 shrink-0 rounded-full border-[3px] border-primary/20 border-t-primary"/>{pending&&<span className="min-w-0 break-words">{pending}</span>}</div> : index===0 ? <>
                    <h3 data-current-heading className="text-base font-semibold text-gray-900 mb-2">What can we help you with?</h3>
                    <p className="mb-3 text-sm text-slate-500 sm:hidden">Free initial enquiry</p>
                    <div className="hidden sm:block">{badge}</div>{enquiryNavigation}
                    <div className="space-y-1.5 sm:space-y-2">{SERVICES.map(s=><OptionButton key={s.id} option={s} selected={s.id===service} onClick={()=>selectService(s)}/>)}</div>
                  </> : current ? <>
                    <BackButton onClick={()=>goTo(index-1)}/>
                    <h3 data-current-heading className="text-base font-semibold text-gray-900 mb-2">{current.title}</h3>{badge}
                    {current.kind==='text' ? <div className="space-y-3">
                      <label className="text-xs text-gray-600" htmlFor="home-enquiry-description">Optional · up to 300 characters. Please do not include passport numbers or sensitive documents.</label>
                      <textarea id="home-enquiry-description" className={inputClass+' resize-none'} rows={4} maxLength={300} value={description} onChange={e=>setDescription(e.target.value)} placeholder="How can we help?"/>
                      <button type="button" className="w-full min-h-11 rounded-xl bg-navy py-3 text-white text-sm font-semibold" onClick={()=>selectAnswer({id:description.trim()?'provided':'skipped',label:description.trim()})}>Continue</button>
                      <button type="button" className="w-full min-h-11 text-sm text-gray-600 underline" onClick={()=>{setDescription('');selectAnswer({id:'skipped',label:''});}}>Not sure / Skip</button>
                    </div> : current.kind==='country' ? <div className="space-y-2">
                      <label htmlFor="home-country" className="sr-only">Search issuing country</label>
                      <input id="home-country" autoComplete="off" className={inputClass} placeholder="Search countries" value={countryQuery} onChange={e=>setCountryQuery(e.target.value)}/>
                      <OptionButton option={{id:'not-sure',label:'Not sure',icon:choiceIcon}} onClick={()=>selectAnswer({id:'not-sure',label:'Not sure'})} selected={answers.country?.id==='not-sure'}/>
                      {!countryQuery.trim()&&<p className="text-xs text-gray-600">Type to find any issuing country.</p>}{countryOptions.length===0&&<p className="text-sm text-gray-600">No matches. Try a different country name.</p>}
                      {visibleCountries.map(o=><OptionButton key={o.id} option={{...o,icon:choiceIcon}} onClick={()=>selectAnswer(o)} selected={answers.country?.id===o.id}/>)}
                    </div> : <div className="space-y-2">{current.options?.map(o=><OptionButton key={o.id} option={{...o,icon:choiceIcon}} selected={answers[current.id]?.id===o.id} onClick={()=>selectAnswer(o)}/>)}</div>}
                  </> : null}
                </motion.div>
              </AnimatePresence>
            </> : stage==='preparing' ? <div>
              <h3 data-current-heading className="text-base font-semibold text-gray-900 mb-4">Preparing your enquiry</h3>
              <div role="progressbar" aria-label="Preparing WhatsApp message" aria-valuemin={0} aria-valuemax={3} aria-valuenow={progress} className="h-1.5 overflow-hidden rounded-full bg-slate-200 mb-5"><motion.div initial={{width:'0%'}} animate={{width:'100%'}} transition={{duration:1.8,ease:'linear'}} className="h-full rounded-full bg-primary" aria-hidden="true"/></div>
              <ul className="space-y-3" aria-label="Message preparation steps">{finalLines.map((line,i)=><li key={i} className="flex min-h-11 items-start gap-3 rounded-[12px] border border-[#E2E8F0] bg-white p-3 text-sm leading-snug text-gray-800"><span aria-hidden="true" className={'grid size-6 shrink-0 place-items-center rounded-full '+(progress>i?'bg-primary/10 text-primary':'bg-slate-100 text-slate-600')}>{progress>i?'✓':<span className="size-1.5 rounded-full bg-current"/>}</span><span className="min-w-0 break-words font-semibold">{progress>i?line:<span aria-hidden="true" className="inline-block w-32 max-w-full rounded-full bg-slate-200 h-2"/>}</span></li>)}</ul>
            </div> : stage==='email-success' ? <div>
              <h3 data-current-heading className="text-base font-semibold text-gray-900 mb-2">Email enquiry sent successfully</h3><p className="text-sm text-gray-600">Our team will reply as soon as availability allows.</p>
              <button type="button" className="mt-4 text-sm underline text-navy" onClick={()=>{setService('');setAnswers({});setDescription('');setCity('');setName('');setEmail('');goTo(0);}}>Start over</button>
            </div> : <div>
              <h3 data-current-heading className="text-base font-semibold text-gray-900 mb-2">Your enquiry summary</h3>
              <p className="text-sm text-gray-600">Your WhatsApp message is ready. Press Send in WhatsApp to complete your enquiry.</p>
              <div className="mt-4 rounded-[12px] border border-[#E2E8F0] bg-slate-50 p-3 text-left space-y-2">
                <div className="flex gap-2 items-start justify-between"><p className="text-xs text-gray-600 min-w-0 break-words"><strong className="text-gray-800">Service: </strong>{serviceLabel}</p><button type="button" className="shrink-0 text-xs font-semibold text-navy underline" onClick={()=>goTo(0)} aria-label="Edit service">Edit</button></div>
                {rows.map(({question,answer})=><div key={question.id} className="flex gap-2 items-start justify-between"><p className="text-xs text-gray-600 min-w-0 break-words"><strong className="text-gray-800">{question.label}: </strong>{answer.label}</p><button type="button" className="shrink-0 text-xs font-semibold text-navy underline" aria-label={'Edit '+question.label} onClick={()=>goTo(flow.indexOf(question)+1)}>Edit</button></div>)}
              </div>
              <fieldset className="mt-4"><legend className="text-xs font-semibold text-navy mb-2">Preferred city (optional)</legend><div className="flex flex-wrap gap-2">{['Warsaw','Katowice','Elsewhere'].map(c=><button key={c} type="button" aria-pressed={city===c} onClick={()=>setCity(city===c?'':c)} className={'rounded-full min-h-9 px-3 py-1 text-xs font-semibold border '+(city===c?'bg-navy text-white border-navy':'text-navy bg-white border-slate-300 hover:border-navy')}>{c}</button>)}</div></fieldset>
              {urgent&&<p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-amber-950">{urgentText}</p>}
              <p className="mt-4 text-xs leading-relaxed font-medium text-gray-700">{fee}</p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" onClick={recordWhatsAppClick} className={'mt-4 '+waClass}>Continue on WhatsApp</a>
              <button type="button" onClick={()=>goTo(0)} className="mt-2 flex w-full min-h-11 items-center justify-center text-sm font-semibold text-gray-700 underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">Edit answers</button>
              {documents&&<div className="mt-3 rounded-[12px] border border-[#E2E8F0] bg-slate-50 p-3"><p className="text-xs font-semibold text-navy mb-2">What to have ready</p><ul className="list-disc pl-4 space-y-1 text-xs text-gray-700">{documents.map(doc=><li key={doc}>{doc}</li>)}</ul><p className="mt-2 text-xs text-gray-600">General preparation list only. Our team will confirm what applies to your case. No documents need to be uploaded here.</p></div>}
              <button type="button" aria-expanded={emailOpen} onClick={()=>{if(!sending)setEmailOpen(!emailOpen);}} className="w-full mt-3 min-h-11 py-3 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold text-center hover:bg-gray-50">Send us an email</button>
              {emailOpen&&<div className="mt-3 space-y-3"><label className="sr-only" htmlFor="home-enquiry-name">Your name</label><input id="home-enquiry-name" autoComplete="name" maxLength={120} value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name *" className={inputClass}/><label className="sr-only" htmlFor="home-enquiry-email">Your email address</label><input id="home-enquiry-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address *" className={inputClass}/>{emailError&&<p role="alert" className="text-xs text-red-700">{emailError}</p>}<button type="button" onClick={()=>void sendEmail()} disabled={sending} aria-busy={sending} className="w-full min-h-11 rounded-xl bg-navy text-white text-sm font-semibold disabled:opacity-60">{sending?'Sending your enquiry…':'Send email enquiry'}</button></div>}
            </div>}
          </div>
        </div>
      </div>
    </EnquiryTouchFeedback>
  );
}
