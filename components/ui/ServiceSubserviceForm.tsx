'use client';

import { useState, useCallback, useRef, useLayoutEffect, useEffect } from 'react';
import { SUB_SERVICES } from '@/lib/data/serviceOptions';
import { MobileEnquiryDialog } from './MobileEnquiryDialog';
import { EnquiryTouchFeedback } from './EnquiryTouchFeedback';
import { EnquiryProgress } from './EnquiryProgress';
import { EnquiryPreparation, EnquiryQuestionLoader, useEnquiryPreparation, useEnquiryQuestionTransition } from './EnquiryPreparation';

// Types from HeroQuestionnaire
interface Option {
  id: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
}

interface State {
  service: string;
  serviceLabel: string;
  subservice: string;
  subserviceLabel: string;
  location: string;
  locationLabel: string;
  processStatus: string;
  processStatusLabel: string;
  timeline: string;
  timelineLabel: string;
  step: 1 | 2 | 3 | 4 | 5;
}


const PROCESS_STATUS_OPTIONS: Option[] = [
  {
    id: 'not-started',
    label: "Haven't started yet",
    sublabel: 'Starting from scratch, need full guidance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    id: 'have-documents',
    label: 'I have documents ready',
    sublabel: 'Documents gathered, need submission help',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    id: 'in-progress',
    label: 'Already started',
    sublabel: 'Process is underway, need help continuing',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
  },
];

const LOCATION_OPTIONS: Option[] = [
  {
    id: 'in-poland',
    label: 'Yes, I am in Poland',
    sublabel: 'Currently living in Poland',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    id: 'outside-poland',
    label: 'No, I am not in Poland yet',
    sublabel: 'Currently outside Poland',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

const TIMELINE_OPTIONS: Option[] = [
  {
    id: 'urgent',
    label: 'Urgent — within a week',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    id: 'within-month',
    label: 'Within a month',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    id: 'within-quarter',
    label: 'Within 2–3 months',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
      </svg>
    ),
  },
  {
    id: 'exploring',
    label: 'Just exploring options',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

// Service label mapping
const SERVICE_LABELS: Record<string, string> = {
  immigration: 'Immigration',
  driving: 'Driving',
  language: 'Translation & Interpretation',
  business: 'Business',
  studies: 'Studies',
};

const STEP_CONFIG = [
  { label: 'Details' },
  { label: 'Location' },
  { label: 'Status' },
  { label: 'Timeline' },
  { label: 'Contact' },
];

// Helpers
function fireGA4(eventName: string, params: Record<string, string | number | boolean>) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, params);
  }
}

// Sub-components
function OptionButton({
  option,
  onClick,
}: {
  option: Option;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border border-gray-200 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:border-primary hover:bg-red-50/50 hover:shadow-[0_4px_16px_rgba(171,22,4,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-150 motion-reduce:transition-none text-left group"
    >
      <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center text-primary transition-colors duration-150">
        {option.icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-semibold text-gray-800 leading-tight">{option.label}</span>
        {option.sublabel && (
          <span className="block text-xs text-gray-600 mt-0.5 leading-tight">{option.sublabel}</span>
        )}
      </span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-gray-300 group-hover:text-primary flex-shrink-0 transition-colors duration-150">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
      </svg>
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

interface ServiceSubserviceFormProps {
  service: string;
  title?: string;
}

export default function ServiceSubserviceForm({ service, title }: ServiceSubserviceFormProps) {
  const returnRoot = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const origin = useRef({ x: 0, y: 0 });
  const openMobile = useCallback(() => {
    origin.current = { x: window.scrollX, y: window.scrollY };
    setMobileOpen(true);
  }, []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const [state, setState] = useState<State>({
    step: 1,
    service: service,
    serviceLabel: SERVICE_LABELS[service] || service,
    subservice: '',
    subserviceLabel: '',
    location: '',
    locationLabel: '',
    processStatus: '',
    processStatusLabel: '',
    timeline: '',
    timelineLabel: '',
  });
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const preparation = useEnquiryPreparation();
  const { line, advance, cancel } = useEnquiryQuestionTransition();
  const [emailOpened, setEmailOpened] = useState(false);
  const emailPending = useRef(false);
  const [emailDeliveryError, setEmailDeliveryError] = useState('');

  const goTo = useCallback((step: 1 | 2 | 3 | 4 | 5) => {
    cancel();
    setState((s) => ({ ...s, step }));
  }, [cancel]);

  const selectSubservice = useCallback((option: Option) => {
    advance([service === 'immigration' ? 'Noting your immigration choice…' : service === 'driving' ? 'Noting your driving choice…' : service === 'language' ? 'Noting your language choice…' : service === 'business' ? 'Noting your business choice…' : 'Noting your study choice…', 'Tailoring your next question…'], () => {
    setState((s) => ({ ...s, subservice: option.id, subserviceLabel: option.label, step: 2 }));
    fireGA4('service_questionnaire_step', { step_number: 1, service: service, subservice: option.id });
    });
  }, [service, advance]);

  const selectLocation = useCallback((option: Option) => {
    advance(['Noting your location…', 'Preparing your next step…'], () => {
    setState((s) => ({ ...s, location: option.id, locationLabel: option.label, step: 3 }));
    fireGA4('service_questionnaire_step', { step_number: 2, service: service, subservice: state.subservice });
    });
  }, [service, state.subservice, advance]);

  const selectProcessStatus = useCallback((option: Option) => {
    advance(['Putting your answers together…', 'Noting your current situation…'], () => {
    setState((s) => ({ ...s, processStatus: option.id, processStatusLabel: option.label, step: 4 }));
    fireGA4('service_questionnaire_step', { step_number: 3, service: service, subservice: state.subservice });
    });
  }, [service, state.subservice, advance]);

  const selectTimeline = useCallback((option: Option) => {
    advance(['Almost there…', 'Building your summary…', 'Putting your answers together…'], () => {
    setState((s) => ({ ...s, timeline: option.id, timelineLabel: option.label, step: 5 }));
    fireGA4('service_questionnaire_step', { step_number: 4, service: service, subservice: state.subservice });
    });
  }, [service, state.subservice, advance]);

  const handleWhatsApp = useCallback(() => {
    if (emailPending.current) return;
    if (!name.trim()) {
      setNameError('Please enter your name.');
      return;
    }
    setNameError('');

    const message =
      `Hi foreigners.pl team! I'm ${name.trim()}.\n\n` +
      `Service: ${state.serviceLabel} — ${state.subserviceLabel}\n` +
      `Location: ${state.locationLabel}\n` +
      `Status: ${state.processStatusLabel}\n` +
      `Timeline: ${state.timelineLabel}` +
      (comments.trim() ? `\n\nComments: ${comments.trim()}` : '') +
      `\n\nCould you tell me more about the process and pricing?`;

    const url = `https://wa.me/48736286264?text=${encodeURIComponent(message)}`;

    preparation.begin(url);
  }, [name, comments, state, preparation]);
  const continueWhatsApp = () => {
    fireGA4('service_questionnaire_submitted', { service: state.service, subservice: state.subservice, timeline: state.timeline });
    // The global consent-aware link listener records the actual handoff once.
  };

  const handleEmail = useCallback(async () => {
    if (emailPending.current) return;
    let hasError = false;
    if (!name.trim()) {
      setNameError('Please enter your name.');
      hasError = true;
    }
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Please enter a valid email.');
      hasError = true;
    }
    if (hasError) return;
    setNameError('');
    setEmailError('');
    setEmailDeliveryError('');
    emailPending.current = true;
              setEmailOpened(true);

    try {
      const response = await fetch('/api/questionnaire-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: state.serviceLabel,
          subservice: state.subserviceLabel,
          location: state.locationLabel,
          processStatus: state.processStatusLabel,
          timeline: state.timelineLabel,
          comments: comments.trim(),
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        setEmailDeliveryError('We could not confirm your email enquiry. Try again, or contact us on WhatsApp or at connect@foreigners.pl.');
      }
    } catch {
      setEmailDeliveryError('We could not confirm your email enquiry. Try again, or contact us on WhatsApp or at connect@foreigners.pl.');
              } finally {
                emailPending.current = false;
                setEmailOpened(false);
              }
  }, [name, email, comments, state]);

  const summaryTracked = useRef(false);
  useEffect(() => {
    if (preparation.stage === 'idle') summaryTracked.current = false;
    if (preparation.stage !== 'summary' || summaryTracked.current) return;
    summaryTracked.current = true;
    fireGA4('service_questionnaire_summary_shown', { service: state.service, subservice: state.subservice, timeline: state.timeline });
  }, [preparation.stage, state.service, state.subservice, state.timeline]);
  const { step } = state;
  const desktopRoot = useRef<HTMLDivElement>(null);
  const previousStep = useRef(step);
  const previousStage = useRef(preparation.stage);
  useLayoutEffect(() => {
    const changed = step !== previousStep.current || preparation.stage !== previousStage.current;
    previousStage.current = preparation.stage;
    previousStep.current = step;
    if (!changed || mobileOpen || !window.matchMedia('(min-width: 640px)').matches) return;
    const heading = desktopRoot.current?.querySelector<HTMLElement>('.fpl-enquiry-step h2, .fpl-enquiry-step h3');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    desktopRoot.current?.querySelector<HTMLElement>('.overflow-y-auto')?.scrollTo({ top: 0, behavior: 'instant' });
  }, [step, mobileOpen, preparation.stage]);

  const compact = (
    <div ref={returnRoot} className="fpl-enquiry sm:hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
      <h3 className="mb-2 text-base font-semibold text-navy">How can we help with {SERVICE_LABELS[service] || service}?</h3>
      <p className="mb-3 text-xs font-semibold text-primary">Free initial enquiry</p>
      <button type="button" onClick={openMobile} className="min-h-12 w-full rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">{step > 1 || submitted || preparation.stage !== 'idle' ? 'Continue your enquiry' : 'Choose a service'}</button>
    </div>
  );
  const cardClass = 'fpl-enquiry bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col ' + (mobileOpen ? 'min-h-[min(640px,80svh)]' : 'h-[640px]');
  const scrollClass = mobileOpen ? 'p-6' : 'p-6 min-h-0 flex-1 overflow-y-auto';
  const content = preparation.stage !== 'idle' ? (
    <div className={cardClass}><div className="h-1 w-full bg-primary shrink-0" /><div className={scrollClass}>
      <EnquiryPreparation preparation={preparation} lines={['Service selected: '+state.serviceLabel+' — '+state.subserviceLabel, 'Preparing your WhatsApp message', 'Ready to send to our team']} onContinue={continueWhatsApp}>
        <p><strong>Name:</strong> {name.trim()}</p><p><strong>Service:</strong> {state.serviceLabel} — {state.subserviceLabel}</p><p><strong>Location:</strong> {state.locationLabel}</p><p><strong>Status:</strong> {state.processStatusLabel}</p><p><strong>Timeline:</strong> {state.timelineLabel}</p>{comments.trim() && <p className="whitespace-pre-wrap"><strong>Comments:</strong> {comments.trim()}</p>}
      </EnquiryPreparation>
    </div></div>
  ) : submitted ? (
      <div className="fpl-enquiry bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="h-1 w-full bg-primary" />
        <div className="p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="#AB1604" strokeWidth={2} className="w-7 h-7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-base font-semibold text-gray-800 mb-1">Message sent successfully</p>
        <p className="text-sm text-gray-500">Our team will reply to your enquiry.</p>

        <button
          onClick={() => { 
            setState({ 
              step: 1, 
              service: service, 
              serviceLabel: SERVICE_LABELS[service] || service,
              subservice: '', 
              subserviceLabel: '', 
              location: '',
              locationLabel: '',
              processStatus: '', 
              processStatusLabel: '', 
              timeline: '', 
              timelineLabel: '' 
            }); 
            setSubmitted(false); preparation.edit();
            setName(''); 
            setNameError('');
            setEmail(''); 
            setEmailError('');
            setComments(''); 
          }}
          className="mt-6 text-xs text-gray-400 hover:text-gray-600 underline"
        >
          Start over
        </button>
        </div>
      </div>
    ) : (
    <div className={cardClass}>
      <div className="h-1 w-full bg-primary shrink-0" />
      <div className={scrollClass}>
      <EnquiryProgress
        current={step}
        total={5}
        label={['Service details', 'Location', 'Current situation', 'Timeline', 'Contact'][step - 1]}
        selected={step === 2 ? state.subserviceLabel : step === 3 ? state.locationLabel : step === 4 ? state.processStatusLabel : step === 5 ? state.timelineLabel : undefined}
      />
      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">{line === null ? '' : line || 'Next question loading.'}</span>
      <div key={step} className="fpl-enquiry-step">
      {line !== null ? <EnquiryQuestionLoader line={line} /> : <>

      {/* Step 1 - Subservice Selection */}
      {step === 1 && (
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">
            {service === 'immigration' && 'Which immigration service?'}
            {service === 'driving' && 'What do you need for driving?'}
            {service === 'language' && 'Which language service?'}
            {service === 'business' && 'What are you looking for?'}
            {service === 'studies' && 'Where are you in your studies?'}
          </h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          {service === 'immigration' && (
            <p className="text-xs text-gray-600 mb-2">Scroll to see all immigration services.</p>
          )}
          <div className={service === 'immigration' ? (mobileOpen ? 'space-y-2' : 'space-y-2 max-h-[420px] overflow-y-auto overscroll-contain pr-1') : 'space-y-2'}>
            {(SUB_SERVICES[service] || []).map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectSubservice(s)} />
            ))}
          </div>
        </div>
      )}

      {/* Step 2 - Location */}
      {step === 2 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(1)} />
          <h3 className="text-base font-semibold text-gray-900 mb-2">Are you currently in Poland?</h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          <div className="space-y-2">
            {LOCATION_OPTIONS.map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectLocation(s)} />
            ))}
          </div>
        </div>
      )}

      {/* Step 3 - Process Status */}
      {step === 3 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(2)} />
          <h3 className="text-base font-semibold text-gray-900 mb-2">Where are you in the process?</h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          <div className="space-y-2">
            {PROCESS_STATUS_OPTIONS.map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectProcessStatus(s)} />
            ))}
          </div>
        </div>
      )}

      {/* Step 4 - Timeline */}
      {step === 4 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(3)} />
          <h3 className="text-base font-semibold text-gray-900 mb-2">How soon do you need us to get started?</h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          <div className="space-y-2">
            {TIMELINE_OPTIONS.map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectTimeline(s)} />
            ))}
          </div>
        </div>
      )}

      {/* Step 5 - Contact Info */}
      {step === 5 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(4)} />
          <h3 className="text-base font-semibold text-gray-900 mb-2">Almost done — let's talk.</h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free enquiry; legal consultations are paid
          </span>

          {/* Summary */}
          <div className="bg-gray-50 rounded-xl p-3 mb-4 space-y-1">
            <p className="mb-2 text-xs font-semibold text-navy">Your enquiry so far</p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Service: </span>
              {state.serviceLabel} — {state.subserviceLabel}
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Location: </span>
              {state.locationLabel}
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Status: </span>
              {state.processStatusLabel}
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Timeline: </span>
              {state.timelineLabel}
            </p>
          </div>

          {/* Form */}
          <div className="space-y-3 mb-4">
            <div>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setNameError(''); }}
                placeholder="Your full name *"
                className={`w-full px-4 py-3 rounded-xl border text-base md:text-sm bg-white text-gray-800 placeholder-gray-400 outline-none transition-colors duration-150 ${nameError ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
              />
              {nameError && <p role="alert" className="text-xs text-red-500 mt-1">{nameError}</p>}
            </div>
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                placeholder="Your email address *"
                className={`w-full px-4 py-3 rounded-xl border text-base md:text-sm bg-white text-gray-800 placeholder-gray-400 outline-none transition-colors duration-150 ${emailError ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
              />
              {emailDeliveryError && <p role="alert" className="text-xs text-red-700 mt-1">{emailDeliveryError}</p>}
              {emailError && <p role="alert" className="text-xs text-red-500 mt-1">{emailError}</p>}
            </div>
            <div>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Any additional comments or questions? (optional)"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-base md:text-sm bg-white text-gray-800 placeholder-gray-400 outline-none focus:border-primary transition-colors duration-150 resize-none"
              />
            </div>
      </div>
          <button
            onClick={handleWhatsApp}
            disabled={emailOpened}
            className="w-full py-3.5 rounded-xl bg-[#25d366] text-navy text-sm font-bold tracking-wide disabled:cursor-wait disabled:opacity-60 hover:-translate-y-px hover:shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-150"
          >
            Prepare WhatsApp message
          </button>

          <button
            onClick={handleEmail}
            disabled={emailOpened}
            aria-busy={emailOpened}
            className="w-full mt-3 py-3.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold text-center hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 disabled:cursor-wait disabled:opacity-80"
          >
            {emailOpened ? <span role="status" className="inline-flex items-center justify-center gap-2"><span aria-hidden="true" className="fpl-enquiry-spinner size-4 rounded-full border-2 border-current border-r-transparent" />Sending your enquiry…</span> : 'Send us an email'}
          </button>
        </div>
      )}
      </>}
      </div>
      </div>
    </div>
  );
  return (
    <EnquiryTouchFeedback>
      {compact}
      {mobileOpen ? (
        <MobileEnquiryDialog onClose={closeMobile} step={preparation.stage === 'idle' ? step : preparation.stage === 'preparing' ? 6 : 7} returnRoot={returnRoot} origin={origin}>{content}</MobileEnquiryDialog>
      ) : (
        <div ref={desktopRoot} className="hidden sm:block">{content}</div>
      )}
    </EnquiryTouchFeedback>
  );
}
