import Link from 'next/link';

export default function EnquiryNavigation() {
  return (
    <nav aria-label="Type of enquiry" className="relative mb-3 grid grid-cols-2 rounded-[12px] border border-[#E2E8F0] bg-slate-100 p-1">
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[10px] bg-navy shadow-sm transition-transform duration-200 ease-out motion-reduce:transition-none" />
      <a href="#individual-enquiry" aria-current="true" className="relative z-10 flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-[10px] px-2 py-2 text-center text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm">
        <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10" cy="6" r="2.5"/><path d="M5.5 15c0-2.4 2-4 4.5-4s4.5 1.6 4.5 4v1h-9z" strokeLinejoin="round"/></svg>
        For Individuals
      </a>
      <Link href="/companies" prefetch className="relative z-10 flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-[10px] px-2 py-2 text-center text-xs font-semibold text-slate-600 transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm">
        <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 16V4h8v12M3 16h13m-3 0V8h3v8M8 7h2m-2 3h2m-2 3h2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        For Companies
      </Link>
    </nav>
  );
}
