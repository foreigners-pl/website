'use client';
import { useCallback,useEffect,useRef,useState,type ReactNode,type MouseEvent } from 'react';
import { motion,useReducedMotion } from 'motion/react';
export function useEnquiryPreparation(){
 const [url,setUrl]=useState('');
 const [stage,setStage]=useState<'idle'|'preparing'|'summary'>('idle');
 const [progress,setProgress]=useState(0);
 const played=useRef(false),locked=useRef(false);
 const reduced=useReducedMotion();
 const begin=useCallback((next:string)=>{
  if(locked.current)return;locked.current=true;setUrl(next);
  const skip=played.current||reduced||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  played.current=true;setProgress(skip?3:1);setStage(skip?'summary':'preparing');
 },[reduced]);
 const edit=useCallback(()=>{locked.current=false;setStage('idle');setUrl('');},[]);
 useEffect(()=>{
  if(stage!=='preparing')return;
  if(reduced){setProgress(3);setStage('summary');return;}
  const timers=[window.setTimeout(()=>setProgress(2),600),window.setTimeout(()=>setProgress(3),1200),window.setTimeout(()=>setStage('summary'),1800)];
  return ()=>timers.forEach(window.clearTimeout);
 },[stage,reduced]);
 return {url,stage,progress,begin,edit};
}
export function EnquiryPreparation({preparation,lines,children,onContinue,editLabel='Edit answers'}:{preparation:ReturnType<typeof useEnquiryPreparation>;lines:[string,string,string];children:ReactNode;onContinue?:(e:MouseEvent<HTMLAnchorElement>)=>void;editLabel?:string}){
 const {stage,progress,url,edit}=preparation;
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus({preventScroll:true});},[stage]);
 return <>
 <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">{stage==='preparing'?lines[progress-1]:'Your enquiry summary is ready. Continue on WhatsApp or edit answers.'}</span>
 {stage==='preparing'?<>
 <h3 ref={heading} tabIndex={-1} className="text-base font-semibold mb-4 text-gray-900">Preparing your enquiry</h3>
 <div role="progressbar" aria-label="Preparing WhatsApp message" aria-valuemin={0} aria-valuemax={3} aria-valuenow={progress} className="h-1.5 overflow-hidden rounded-full bg-slate-200 mb-5"><motion.div initial={{width:'0%'}} animate={{width:'100%'}} transition={{duration:1.8,ease:'linear'}} className="h-full bg-primary" aria-hidden="true"/></div>
 <ul className="space-y-3" aria-label="Message preparation steps">{lines.map((l,i)=><li key={l} className="flex min-h-11 gap-3 rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800"><span aria-hidden="true" className={'grid size-6 shrink-0 place-items-center rounded-full '+(progress>i?'bg-primary/10 text-primary':'bg-slate-100 text-gray-600')}>{progress>i?'✓':'·'}</span>{progress>i?<span className="min-w-0 break-words font-semibold">{l}</span>:<span aria-hidden="true" className="mt-2 inline-block w-32 h-2 rounded-full bg-slate-200"/>}</li>)}</ul>
 </>:<>
 <h3 ref={heading} tabIndex={-1} className="text-base font-semibold mb-2 text-gray-900">Your enquiry summary</h3>
 <p className="text-sm text-gray-600">Your WhatsApp message is ready. Press Send in WhatsApp to complete your enquiry.</p>
 <div className="mt-4 rounded-xl border border-gray-200 bg-slate-50 p-3 text-left text-xs text-gray-700 break-words">{children}</div>
 <a href={url} target="_blank" rel="noopener noreferrer" onClick={onContinue} className="mt-4 flex min-h-11 w-full items-center justify-center rounded-xl bg-[#25d366] px-4 py-3.5 text-sm font-bold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">Continue on WhatsApp</a>
 <button type="button" onClick={edit} className="mt-3 flex w-full min-h-11 items-center justify-center text-sm font-semibold text-gray-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">{editLabel}</button>
 </>}</>;
}
export function useEnquiryQuestionTransition(){
 const [line,setLine]=useState<string|null>(null);
 const locked=useRef(false),used=useRef(new Set<string>()),timer=useRef<number|null>(null);
 const reduced=useReducedMotion();
 const cancel=useCallback(()=>{if(timer.current!==null)window.clearTimeout(timer.current);timer.current=null;locked.current=false;setLine(null);},[]);
 useEffect(()=>()=>{if(timer.current!==null)window.clearTimeout(timer.current);},[]);
 const advance=useCallback((candidates:string[],action:()=>void)=>{
  if(locked.current)return;locked.current=true;
  if(reduced||window.matchMedia('(prefers-reduced-motion: reduce)').matches){action();queueMicrotask(()=>{locked.current=false;});return;}
  const next=candidates.find(x=>x&&!used.current.has(x))||'';if(next)used.current.add(next);setLine(next);
  timer.current=window.setTimeout(()=>{action();setLine(null);timer.current=window.setTimeout(()=>{locked.current=false;timer.current=null;},190);},1200);
 },[reduced]);
 return {line,cancel,advance};
}
export function EnquiryQuestionLoader({line}:{line:string}){
 return <div data-question-transition className="flex min-h-[300px] flex-col items-center justify-center gap-4 px-3 text-center text-sm font-semibold text-navy"><span aria-hidden="true" className="fpl-enquiry-spinner size-12 shrink-0 rounded-full border-[3px] border-primary/20 border-t-primary"/><span>{line}</span><span className="sr-only" role="status" aria-live="polite">{line||'Next question loading.'}</span></div>;
}
