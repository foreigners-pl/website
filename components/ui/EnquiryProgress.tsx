'use client';

export type EnquiryCrumb = { label: string; step: number };

export function EnquiryProgress({ current, total, label, selected, crumbs = [], onJump, hideOnFirstStep = false }: {
  current: number;
  total: number;
  label: string;
  selected?: string;
  crumbs?: EnquiryCrumb[];
  onJump?: (step: number) => void;
  hideOnFirstStep?: boolean;
}) {
  const completed = Math.max(0, Math.min(total, current - 1));
  if (hideOnFirstStep && current <= 1) return null;

  return (
    <div className="mb-3 space-y-1.5">
      <div className="h-1 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Enquiry progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} aria-valuetext={`${completed} of ${total} steps completed. Step ${current}: ${label}`}>
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${Math.max(8, (current / total) * 100)}%` }} />
      </div>
      {crumbs.length > 0 && (
        <nav aria-label="Selected enquiry choices" className="flex flex-wrap items-center gap-1">
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.step}-${crumb.label}`} className="inline-flex items-center gap-1">
              {index > 0 && <span aria-hidden="true" className="text-slate-400">›</span>}
              <button
                type="button"
                onClick={() => onJump?.(crumb.step)}
                className="rounded-full border border-[#E2E8F0] bg-white px-2 py-0.5 text-[11px] font-semibold text-navy transition-colors duration-150 hover:border-primary hover:text-primary"
              >
                {crumb.label}
              </button>
            </span>
          ))}
        </nav>
      )}
      {selected && crumbs.length === 0 && (
        <p className="flex items-start gap-1.5 text-xs leading-snug text-gray-600">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="mt-px size-3.5 shrink-0 text-primary"><path strokeLinecap="round" strokeLinejoin="round" d="m4 10 4 4 8-8"/></svg>
          <span className="min-w-0 break-words"><span className="font-semibold text-navy">Selected:</span> {selected}</span>
        </p>
      )}
      <span className="sr-only" role="status" aria-live="polite">Step {current} of {total}: {label}{selected ? `. Selected: ${selected}.` : ''}</span>
    </div>
  );
}
