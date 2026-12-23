'use client';
import { useState } from 'react';
import Link from 'next/link';
export default function AdminLogin({preview,revocationWarning=false}:{preview:boolean;revocationWarning?:boolean}) {
 const [email,setEmail]=useState(''),[code,setCode]=useState(''),[stage,setStage]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 async function submit(e:React.FormEvent) {
  e.preventDefault();setError('');setBusy(true);
  try {
   const r=await fetch('/api/admin/'+(stage?'verify-code':'send-code'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,code})});
   const data=await r.json();if(!r.ok||!data.ok) throw new Error(data.error||'Unable to sign in.');
   if(stage) window.location.assign('/workspace-8df75bdc2a/analytics');else setStage(true);
  }catch(e){setError(e instanceof Error?e.message:'Unable to sign in.');}finally{setBusy(false)}
 }
 return <main className="grid min-h-screen place-items-center px-5 py-8 sm:py-12">
 <section aria-labelledby="sign-in-heading" className="w-full max-w-[420px] rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_48px_rgba(11,31,51,0.08)] sm:p-9">
  <div className="flex justify-center"><img src="/branding/logo.svg" alt="Foreigners.pl" className="h-11 max-w-[200px] object-contain"/></div>
  <div className="mt-7 text-center">
   <h1 id="sign-in-heading" className="text-2xl font-semibold tracking-tight text-[#0b1f33]">Admin sign in</h1>
   <p className="mt-2 text-sm text-slate-600">{stage?'Enter the sign-in code sent to your email.':'Use your company email to sign in.'}</p>
  </div>
  {revocationWarning&&<p role="alert" className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Signed out on this browser, but server revocation could not be confirmed. Contact your administrator if you suspect your session was copied.</p>}
  <form className="mt-6 space-y-4" onSubmit={submit}>
   <label className="block text-sm font-semibold">Company email<input type="email" required value={email} onChange={e=>{setEmail(e.target.value);setStage(false);setCode('')}} autoComplete="email" placeholder="your company email" className="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-3 font-normal focus-visible:border-[#1544d8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1544d8]"/></label>
   {stage&&<label className="block text-sm font-semibold">One-time code<input inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6,10}" value={code} onChange={e=>setCode(e.target.value)} className="mt-1.5 block w-full rounded-xl border border-slate-300 px-3.5 py-3 tracking-widest focus-visible:border-[#1544d8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1544d8]"/></label>}
   {error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
   <button disabled={busy||preview} className="w-full rounded-xl bg-[#0b1f33] px-4 py-3 font-semibold text-white hover:bg-[#183650] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1544d8] disabled:opacity-50">{busy?'Please wait…':stage?'Verify and sign in':'Send sign-in code'}</button>
   {stage&&<button type="button" onClick={()=>{setStage(false);setCode('')}} className="block rounded text-center text-sm font-medium text-slate-600 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1544d8]">Request another code</button>}
  </form>
  <p className="mt-5 border-t border-slate-100 pt-4 text-center text-xs leading-5 text-slate-500">Stay signed in on this browser for up to 14 days.<br/>Sign out on shared devices.</p>
  {preview&&<div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">Preview only · email sending disabled. <Link href="/workspace-8df75bdc2a/preview" className="rounded font-semibold underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1544d8]">Explore sample dashboard</Link>.</div>}
 </section></main>;
}
