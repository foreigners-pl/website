'use client';

export function EnquiryProgress({ current, total, label, selected }: {
  current: number; total: number; label: string; selected?: string;
}) {
  const completed = Math.max(0, Math.min(total, current - 1));
  return (
    <div className="mb-3 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-x-2 text-xs font-semibold text-navy">
        <span>Step {current} of {total}</span>
        <span className="text-gray-600">{label}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-200" role="progressbar" aria-label="Enquiry progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} aria-valuetext={`${completed} of ${total} steps completed. Step ${current}: ${label}`}>
        <div className="h-full rounded-full bg-primary transition-[width] duration-[360ms] ease-out motion-reduce:transition-none" style={{ width: `${completed / total * 100}%` }} />
      </div>
      {selected && (
        <p className="flex items-start gap-1.5 text-xs leading-snug text-gray-600">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="mt-px size-3.5 shrink-0 text-primary"><path strokeLinecap="round" strokeLinejoin="round" d="m4 10 4 4 8-8"/></svg>
          <span className="min-w-0 break-words"><span className="font-semibold text-navy">Selected:</span> {selected}</span>
        </p>
      )}
      <span className="sr-only" role="status" aria-live="polite">Step {current} of {total}: {label}{selected ? `. Selected: ${selected}.` : ''}</span>
    </div>
  );
}
