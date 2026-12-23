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
 return <main className="grid min-h-screen place-items-center px-5 py-12"><div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-[.9fr_1.1fr]">
 <div className="flex flex-col justify-between bg-[#0b1f33] p-8 text-white md:p-12"><img src="/branding/logo.svg" alt="Foreigners.pl" className="h-12 w-fit rounded-lg bg-white p-2"/><div className="mt-12"><p className="mb-4 text-xs font-semibold tracking-[.2em] text-sky-200">INTERNAL WORKSPACE</p><h1 className="text-3xl font-semibold leading-tight md:text-4xl">Clarity for every campaign.</h1><p className="mt-4 leading-relaxed text-slate-300">Private website performance, lead attribution and campaign insights for the Foreigners.pl team.</p></div><p className="mt-12 text-xs text-slate-400">Authorized team access only.</p></div>
 <div className="p-8 md:p-12"><p className="text-xs font-semibold uppercase tracking-widest text-red-600">Secure sign-in</p><h2 className="mt-3 text-2xl font-bold">Welcome back</h2><p className="mt-3 text-sm text-slate-600">Use the approved company email to receive a one-time sign-in code. No password needed. On this browser, a new sign-in lasts up to 14 days. Sign out when using a shared device.</p>
 {revocationWarning&&<p role="alert" className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">This browser has signed out, but the server could not confirm revocation. If you think someone copied your session, contact your administrator.</p>}
 {preview&&<div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Preview only. Email sending is disabled. <Link href="/workspace-8df75bdc2a/preview" className="font-semibold underline">Explore the sample dashboard</Link>.</div>}
 <form className="mt-7 space-y-5" onSubmit={submit}><label className="block text-sm font-semibold">Company email<input type="email" required value={email} onChange={e=>{setEmail(e.target.value);setStage(false);setCode('')}} autoComplete="email" placeholder="your company email" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 font-normal"/></label>
 {stage&&<label className="block text-sm font-semibold">One-time code<input inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6,10}" value={code} onChange={e=>setCode(e.target.value)} className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 tracking-widest"/><span className="mt-2 block text-xs font-normal text-slate-500">Check the company mailbox.</span></label>}
 {error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
 <button disabled={busy||preview} className="w-full rounded-xl bg-[#0b1f33] px-4 py-3 font-semibold text-white disabled:opacity-50">{busy?'Please wait…':stage?'Verify and sign in':'Send sign-in code'}</button>
 {stage&&<button type="button" onClick={()=>{setStage(false);setCode('');setError('')}} className="text-sm text-slate-600 underline">Request another code</button>}</form><p className="mt-6 text-xs text-slate-500">This is a private admin area. If you are not an authorized member, return to the <Link href="/" className="underline">public website</Link>.</p></div></div></main>;
}
