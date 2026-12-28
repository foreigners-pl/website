'use client';
import { trackWhatsAppHandoff } from '@/lib/track-traffic';

import { useState, useCallback, useRef, useLayoutEffect, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SUB_SERVICES } from '@/lib/data/serviceOptions';
import { EnquiryTouchFeedback } from './EnquiryTouchFeedback';
import { EnquiryProgress, type EnquiryCrumb } from './EnquiryProgress';

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = 1 | 2 | 3 | 4 | 5 | 6;
type ReviewStage = 'idle' | 'preparing' | 'summary';

interface Option {
  id: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
}

interface State {
  step: Step;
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
}

const INITIAL_STATE: State = {
  step: 1,
  service: '',
  serviceLabel: '',
  subservice: '',
  subserviceLabel: '',
  location: '',
  locationLabel: '',
  processStatus: '',
  processStatusLabel: '',
  timeline: '',
  timelineLabel: '',
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICES: Option[] = [
  {
    id: 'immigration',
    label: 'Immigration',
    sublabel: 'TRC / Karta Pobytu, PRC, Citizenship',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
      </svg>
    ),
  },
  {
    id: 'driving',
    label: 'Driving',
    sublabel: 'Licence exchange, international permit',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
  {
    id: 'language',
    label: 'Translation & Interpretation',
    sublabel: 'Sworn translation, interpreting & remote assistance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
      </svg>
    ),
  },
  {
    id: 'business',
    label: 'Business',
    sublabel: 'Company setup, accounting, consulting',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    id: 'studies',
    label: 'Studies',
    sublabel: 'University admission, student visa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    id: 'other',
    label: 'Other',
    sublabel: 'Something not listed above',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
  },
];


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

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fireGA4(eventName: string, params: Record<string, string | number | boolean>) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, params);
  }
}

// The messages describe navigation, not a legal assessment. A line is consumed
// only when it is displayed, and the collection lives for the page visit.
const SERVICE_TRANSITION_LINES: Record<string, readonly string[]> = {
  immigration: ['Opening immigration options…', 'Narrowing down your permit type…'],
  driving: ['Loading licence options…', 'Getting the driving steps ready…'],
  language: ['Loading language services…', 'Setting up translation and interpretation choices…'],
  business: ['Opening business services…', 'Lining up company options…'],
  studies: ['Loading study options…', 'Getting student services ready…'],
  other: ['Opening a space for your question…'],
};
const PERMIT_CHOICES = new Set(['trc', 'permanent', 'blue-card', 'trc-takeover', 'trc-submission']);

function nextTransitionLine(step: Step, service: string, answer: Option, used: Set<string>): string {
  const serviceLines = SERVICE_TRANSITION_LINES[step === 1 ? answer.id : service] || [];
  const candidates: string[] = [];
  if (step === 1) {
    if (serviceLines[0]) candidates.push(serviceLines[0]);
    // The language choices are actually shown on the following screen.
    if (answer.id === 'language' && serviceLines[1]) candidates.push(serviceLines[1]);
    candidates.push('Tailoring your options…', 'Noting your choice…', 'Preparing your next step…');
  } else if (step === 2) {
    if (service === 'immigration' && PERMIT_CHOICES.has(answer.id)) candidates.push(serviceLines[1]);
    else if (service === 'driving' || service === 'business' || service === 'studies') {
      if (serviceLines[1]) candidates.push(serviceLines[1]);
    }
    candidates.push('Noting your choice…', 'Preparing your next step…', 'Putting your answers together…');
  } else if (step === 5) {
    // The next screen is the last contact question and displays the chosen answers.
    candidates.push('Almost there…', 'Building your summary…', 'Putting your answers together…', 'Noting your choice…', 'Preparing your next step…');
  } else {
    if (step === 3) candidates.push('Noting your choice…', 'Preparing your next step…', 'Putting your answers together…');
    else candidates.push('Preparing your next step…', 'Putting your answers together…', 'Noting your choice…');
  }
  const line = candidates.find(candidate => candidate && !used.has(candidate)) || '';
  if (line) used.add(line);
  return line;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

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

// ─── Main Component ───────────────────────────────────────────────────────────

function initialQuestionnaireState(initialService?: string): State {
  const service = SERVICES.find((option) => option.id === initialService && option.id !== 'other');
  return service ? { ...INITIAL_STATE, service: service.id, serviceLabel: service.label, step: 2 } : { ...INITIAL_STATE };
}

export default function HeroQuestionnaire({ headingLevel = 3, enquiryNavigation, reviewBeforeWhatsApp = false, initialService }: { headingLevel?: 2 | 3; enquiryNavigation?: React.ReactNode; reviewBeforeWhatsApp?: boolean; initialService?: string } = {}) {
  const StepHeading = headingLevel === 2 ? "h2" : "h3";
  const [state, setState] = useState<State>(() => initialQuestionnaireState(initialService));
  const fromServicePage = Boolean(initialService && SERVICES.some(option => option.id === initialService && option.id !== 'other'));
  const startTracked = useRef(false);
  const recordStart = useCallback((service: string) => {
    if (fromServicePage) {
      if (!startTracked.current) {
        fireGA4('service_questionnaire_started', { service });
        startTracked.current = true;
      }
      return;
    }
    fireGA4('questionnaire_started', { service });
  }, [fromServicePage]);
  const recordStep = useCallback((step: number, service: string, subservice: string) => {
    if (fromServicePage) {
      fireGA4('service_questionnaire_step', { step_number: step - 1, service, subservice });
    } else {
      fireGA4('questionnaire_step', { step_number: step, step_1: service, step_2: subservice });
    }
  }, [fromServicePage]);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const confirmTimer = useRef<number | null>(null);
  const unlockTimer = useRef<number | null>(null);
  const stepLocked = useRef(false);
  const [pendingStepMessage, setPendingStepMessage] = useState<string | null>(null);
  const usedTransitionLines = useRef<Set<string>>(new Set());
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);
  const [emailOpened, setEmailOpened] = useState(false);
  const emailPending = useRef(false);
  const [emailDeliveryError, setEmailDeliveryError] = useState('');
  const desktopRoot = useRef<HTMLDivElement>(null);
  const [reviewStage, setReviewStage] = useState<ReviewStage>('idle');
  const [reviewProgress, setReviewProgress] = useState(0);
  const [reviewUrl, setReviewUrl] = useState('');
  const [reviewHeight, setReviewHeight] = useState(0);
  const reviewPlayed = useRef(false);
  const previousReviewStage = useRef<ReviewStage>('idle');

  const reducedMotion = useReducedMotion();

  const goTo = useCallback((step: Step, nextDirection: 1 | -1 = -1) => {
    if (reviewBeforeWhatsApp) {
      if (confirmTimer.current !== null) window.clearTimeout(confirmTimer.current);
      if (unlockTimer.current !== null) window.clearTimeout(unlockTimer.current);
      confirmTimer.current = null;
      unlockTimer.current = null;
      stepLocked.current = false;
      setPendingStepMessage(null);
    }
    setDirection(nextDirection);
    setPendingId(null);
    setState((s) => ({ ...s, step }));
  }, [reviewBeforeWhatsApp]);

  const confirmThen = useCallback((option: Option, action: () => void) => {
    if (pendingId || stepLocked.current) return;
    if (!reviewBeforeWhatsApp) {
      setPendingId(option.id);
      const delay = reducedMotion ? 0 : 70;
      if (confirmTimer.current) window.clearTimeout(confirmTimer.current);
      confirmTimer.current = window.setTimeout(() => {
        setDirection(1);
        action();
        setPendingId(null);
      }, delay);
      return;
    }
    const skip = reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    stepLocked.current = true;
    const finish = () => {
      confirmTimer.current = null;
      setDirection(1);
      action();
      setPendingStepMessage(null);
      setPendingId(null);
      if (skip) stepLocked.current = false;
      else unlockTimer.current = window.setTimeout(() => {
        stepLocked.current = false;
        unlockTimer.current = null;
      }, 190);
    };
    if (skip) {
      finish();
    } else {
      setPendingId(option.id);
      setPendingStepMessage(nextTransitionLine(state.step, state.service, option, usedTransitionLines.current));
      confirmTimer.current = window.setTimeout(finish, 1200);
    }
  }, [pendingId, reducedMotion, reviewBeforeWhatsApp, state.step, state.service]);

  const selectService = useCallback((option: Option) => {
    confirmThen(option, () => {
      if (option.id === 'other') {
        setState((s) => ({ ...(s.service === option.id ? s : INITIAL_STATE), service: option.id, serviceLabel: option.label, subservice: 'other', subserviceLabel: 'Other', step: 3 }));
      } else {
        setState((s) => ({ ...(s.service === option.id ? s : INITIAL_STATE), service: option.id, serviceLabel: option.label, step: 2 }));
      }
      recordStart(option.id);
    });
  }, [confirmThen, recordStart]);

  const selectSubservice = useCallback((option: Option) => {
    confirmThen(option, () => {
      setState((s) => ({ ...s, ...(s.subservice === option.id ? {} : { location: '', locationLabel: '', processStatus: '', processStatusLabel: '', timeline: '', timelineLabel: '' }), subservice: option.id, subserviceLabel: option.label, step: 3 }));
      if (fromServicePage) recordStart(state.service);
      recordStep(2, state.service, option.id);
    });
  }, [confirmThen, state.service, fromServicePage, recordStart, recordStep]);

  const selectLocation = useCallback((option: Option) => {
    confirmThen(option, () => {
      setState((s) => ({ ...s, ...(s.location === option.id ? {} : { processStatus: '', processStatusLabel: '', timeline: '', timelineLabel: '' }), location: option.id, locationLabel: option.label, step: 4 }));
      recordStep(3, state.service, state.subservice);
    });
  }, [confirmThen, state.service, state.subservice, recordStep]);

  const selectProcessStatus = useCallback((option: Option) => {
    confirmThen(option, () => {
      setState((s) => ({ ...s, ...(s.processStatus === option.id ? {} : { timeline: '', timelineLabel: '' }), processStatus: option.id, processStatusLabel: option.label, step: 5 }));
      recordStep(4, state.service, state.subservice);
    });
  }, [confirmThen, state.service, state.subservice, recordStep]);

  const selectTimeline = useCallback((option: Option) => {
    confirmThen(option, () => {
      setState((s) => ({ ...s, timeline: option.id, timelineLabel: option.label, step: 6 }));
      recordStep(5, state.service, state.subservice);
    });
  }, [confirmThen, state.service, state.subservice, recordStep]);

  const showSummary = useCallback(() => {
    setReviewProgress(3);
    setReviewStage('summary');
    fireGA4(fromServicePage ? 'service_questionnaire_summary_shown' : 'questionnaire_summary_shown', {
      service: state.service, subservice: state.subservice, timeline: state.timeline,
    });
  }, [state.service, state.subservice, state.timeline, fromServicePage]);

  useEffect(() => {
    if (reviewStage !== 'preparing') return;
    if (reducedMotion) {
      showSummary();
      return;
    }
    const t2 = window.setTimeout(() => setReviewProgress(2), 600);
    const t3 = window.setTimeout(() => setReviewProgress(3), 1200);
    const end = window.setTimeout(showSummary, 1800);
    return () => { window.clearTimeout(t2); window.clearTimeout(t3); window.clearTimeout(end); };
  }, [reviewStage, reducedMotion, showSummary]);

  useEffect(() => () => {
    if (confirmTimer.current !== null) window.clearTimeout(confirmTimer.current);
    if (unlockTimer.current !== null) window.clearTimeout(unlockTimer.current);
  }, []);

  const handleSubmit = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    if (emailPending.current) return;
    if (!name.trim()) {
      setNameError('Please enter your name.');
      return;
    }
    setNameError('');

    const subserviceLine = state.service === 'other'
      ? `${state.serviceLabel}`
      : `${state.serviceLabel} — ${state.subserviceLabel}`;

    const message =
      `Hi foreigners.pl team! I'm ${name.trim()}.\n\n` +
      `• Service: ${subserviceLine}\n` +
      `• Location: ${state.locationLabel}\n` +
      `• Status: ${state.processStatusLabel}\n` +
      `• Timeline: ${state.timelineLabel}` +
      (comments.trim() ? `\n\n• Comments: ${comments.trim()}` : '') +
      `\n\nCould you tell me more about the process and pricing?`;

    const url = `https://wa.me/48736286264?text=${encodeURIComponent(message)}`;

    if (reviewBeforeWhatsApp) {
      // Preserve the height of the completed contact card during review, including mobile.
      setReviewHeight(Math.ceil(desktopRoot.current?.querySelector<HTMLElement>('.fpl-enquiry')?.getBoundingClientRect().height ?? 0));
      setReviewUrl(url);
      const skip = reviewPlayed.current || reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      reviewPlayed.current = true;
      if (skip) showSummary();
      else {
        setReviewProgress(1);
        setReviewStage('preparing');
      }
      return;
    }

    fireGA4('questionnaire_submitted', {
      service: state.service,
      subservice: state.subservice,
      timeline: state.timeline,
    });

    setWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    trackWhatsAppHandoff(event.nativeEvent.isTrusted);
  }, [name, state, comments, reviewBeforeWhatsApp, reducedMotion, showSummary]);

  const { step } = state;
  const previousStep = useRef(step);
  useLayoutEffect(() => {
    const changed = step !== previousStep.current;
    previousStep.current = step;
    if (!changed) return;
    const scrollArea = desktopRoot.current?.querySelector<HTMLElement>('[data-enquiry-scroll]');
    if (reviewBeforeWhatsApp) scrollArea?.scrollTo({ top: 0, behavior: 'instant' });
    const heading = desktopRoot.current?.querySelector<HTMLElement>('.fpl-enquiry-step h2, .fpl-enquiry-step h3');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      if (reviewBeforeWhatsApp && window.matchMedia('(max-width: 639px)').matches) {
        const top = heading.getBoundingClientRect().top;
        if (top < 88 || top > window.innerHeight - 180) window.scrollTo({ top: Math.max(0, window.scrollY + top - 88), behavior: 'instant' });
      }
    }
    if (!reviewBeforeWhatsApp) desktopRoot.current?.querySelector<HTMLElement>('.overflow-y-auto')?.scrollTo({ top: 0, behavior: 'instant' });
  }, [step, reviewBeforeWhatsApp]);

  useLayoutEffect(() => {
    if (pendingStepMessage === null || !reviewBeforeWhatsApp) return;
    desktopRoot.current?.querySelector<HTMLElement>('[data-enquiry-scroll]')?.scrollTo({ top: 0, behavior: 'instant' });
    const feedback = desktopRoot.current?.querySelector<HTMLElement>('[data-question-transition]');
    if (feedback && window.matchMedia('(max-width: 639px)').matches) {
      const top = feedback.getBoundingClientRect().top;
      if (top < 88 || top > window.innerHeight - 180) window.scrollTo({ top: Math.max(0, window.scrollY + top - 88), behavior: 'instant' });
    }
  }, [pendingStepMessage, reviewBeforeWhatsApp]);

  useLayoutEffect(() => {
    if (previousReviewStage.current === reviewStage) return;
    previousReviewStage.current = reviewStage;
    const heading = desktopRoot.current?.querySelector<HTMLElement>(
      reviewStage === 'idle' ? '.fpl-enquiry-step h2, .fpl-enquiry-step h3' : '[data-review-heading]',
    );
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      if (window.matchMedia('(max-width: 639px)').matches) {
        // The previous action can be far down the mobile card; reveal the new state
        // immediately rather than leaving the visitor looking at reserved blank space.
        const top = heading.getBoundingClientRect().top;
        if (top < 88 || top > window.innerHeight - 180) {
          window.scrollTo({ top: Math.max(0, window.scrollY + top - 88), behavior: 'instant' });
        }
      }
    }
  }, [reviewStage]);

  const editAnswers = () => {
    setReviewStage('idle');
    setReviewProgress(0);
    setReviewUrl('');
    goTo(6);
  };

  const recordWhatsAppClick = () => {
    const params = { service: state.service, subservice: state.subservice, timeline: state.timeline };
    fireGA4(fromServicePage ? 'service_questionnaire_submitted' : 'questionnaire_submitted', params);
    fireGA4(fromServicePage ? 'service_questionnaire_whatsapp_clicked' : 'questionnaire_whatsapp_clicked', params);
    // The existing global consent-aware WhatsApp anchor listener counts this click.
  };

  const crumbs: EnquiryCrumb[] = [];
  if (state.serviceLabel) crumbs.push({ label: state.serviceLabel, step: 1 });
  if (state.subserviceLabel && state.service !== 'other') crumbs.push({ label: state.subserviceLabel, step: 2 });
  if (state.locationLabel) crumbs.push({ label: state.locationLabel, step: 3 });
  if (state.processStatusLabel) crumbs.push({ label: state.processStatusLabel, step: 4 });
  if (state.timelineLabel) crumbs.push({ label: state.timelineLabel, step: 5 });

  const cardClass = "fpl-enquiry bg-white rounded-[14px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)] border border-[#E2E8F0] overflow-hidden flex flex-col " +
    (reviewBeforeWhatsApp ? "h-[min(640px,85svh)] sm:h-[640px]" : "sm:h-[640px]");
  const scrollClass = reviewBeforeWhatsApp
    ? "min-h-0 flex-1 overflow-y-auto overscroll-auto"
    : "sm:min-h-0 sm:flex-1 sm:overflow-y-auto";
  const enquirySummary = (
    <div className="mt-4 rounded-[12px] border border-[#E2E8F0] bg-slate-50 p-3 text-left space-y-1">
      {reviewStage !== 'summary' && <p className="mb-2 text-xs font-semibold text-navy">Your enquiry summary</p>}
      <p className="text-xs text-gray-600"><span className="font-semibold text-gray-800">Service: </span>{state.service === 'other' ? state.serviceLabel : `${state.serviceLabel} — ${state.subserviceLabel}`}</p>
      <p className="text-xs text-gray-600"><span className="font-semibold text-gray-800">Location: </span>{state.locationLabel}</p>
      <p className="text-xs text-gray-600"><span className="font-semibold text-gray-800">Status: </span>{state.processStatusLabel}</p>
      <p className="text-xs text-gray-600"><span className="font-semibold text-gray-800">Timeline: </span>{state.timelineLabel}</p>
    </div>
  );
  const reviewLines = [
    'Service selected: ' + (state.service === 'other' ? state.serviceLabel : state.serviceLabel + ' — ' + state.subserviceLabel),
    'Preparing your WhatsApp message',
    'Ready to send to our team',
  ];

  const content = reviewStage !== 'idle' ? (
    <div className={cardClass} style={{ minHeight: reviewHeight || undefined }}>
      <div className="h-1 w-full bg-primary shrink-0" />
      <div data-enquiry-scroll className={`p-4 sm:p-6 ${scrollClass}`}>
        {reviewStage === 'preparing' ? (
          <div>
            <StepHeading data-review-heading className="text-base font-semibold text-gray-900 mb-4" tabIndex={-1}>Preparing your enquiry</StepHeading>
            <div role="progressbar" aria-label="Preparing WhatsApp message" aria-valuemin={0} aria-valuemax={3} aria-valuenow={reviewProgress} className="h-1.5 overflow-hidden rounded-full bg-slate-200 mb-5">
              <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.8, ease: 'linear' }} className="h-full rounded-full bg-primary" aria-hidden="true" />
            </div>
            <ul className="space-y-3" aria-label="Message preparation steps">
              {reviewLines.map((line, index) => (
                <li key={index} className="flex min-h-11 items-start gap-3 rounded-[12px] border border-[#E2E8F0] bg-white p-3 text-sm leading-snug text-gray-800">
                  <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full ${reviewProgress > index ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-600'}`}>
                    {reviewProgress > index ? (
                      <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4 10 4 4 8-8" /></svg>
                    ) : <span className="size-1.5 rounded-full bg-current" />}
                  </span>
                  <span className={`min-w-0 break-words ${reviewProgress > index ? 'font-semibold' : 'text-gray-600'}`}>{reviewProgress > index ? line : <span aria-hidden="true" className="inline-block w-32 max-w-full rounded-full bg-slate-200 h-2" />}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <StepHeading data-review-heading className="text-base font-semibold text-gray-900 mb-2" tabIndex={-1}>Your enquiry summary</StepHeading>
            <p className="text-sm text-gray-600">Your WhatsApp message is ready. Press Send in WhatsApp to complete your enquiry.</p>
            {enquirySummary}
            <a href={reviewUrl} target="_blank" rel="noopener noreferrer" onClick={recordWhatsAppClick} className="mt-4 flex min-h-11 w-full items-center justify-center rounded-xl bg-[#25d366] px-4 py-3.5 text-sm font-bold text-navy tracking-wide transition-all duration-150 hover:shadow-[0_4px_20px_rgba(37,211,102,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy motion-reduce:transition-none">Continue on WhatsApp</a>
            <button type="button" onClick={editAnswers} className="mt-3 flex w-full min-h-11 items-center justify-center text-sm font-semibold text-gray-700 underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">Edit answers</button>
          </div>
        )}
      </div>
    </div>
  ) : submitted || whatsAppUrl ? (
      <motion.div 
        initial={reducedMotion ? false : { opacity: 0.96, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cardClass}
      >
          <div className="h-1 w-full bg-primary shrink-0" />
          <div data-enquiry-scroll className={`p-6 text-center sm:p-8 ${scrollClass}`}>
        <motion.div
          initial={reducedMotion ? false : { scale: 0.86, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.2, 0.75, 0.3, 1] }}
          className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#AB1604" strokeWidth={2} className="w-7 h-7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </motion.div>
        <p className="text-base font-semibold text-gray-800 mb-1">{whatsAppUrl ? 'Complete your enquiry in WhatsApp' : 'Message sent successfully'}</p>
        <p className="text-sm text-gray-500">{whatsAppUrl ? 'Your draft is ready. Press Send in WhatsApp to complete your enquiry.' : 'A specialist will reply as soon as availability allows.'}</p>
          {enquirySummary}
          {whatsAppUrl && (
            <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-[12px] bg-[#25d366] px-4 text-sm font-bold text-navy">Open WhatsApp</a>
          )}
        <button
          onClick={() => { setState(initialQuestionnaireState(initialService)); startTracked.current = false; setSubmitted(false); setWhatsAppUrl(null); setName(''); setNameError(''); setEmail(''); setEmailError(''); setComments(''); setPendingId(null); }}
          className="mt-6 text-xs text-gray-600 hover:text-gray-600 underline"
        >
          Start over
        </button>
        </div>
      </motion.div>
    ) : (
      <div
        className={cardClass}
      >
        <div className="h-1 w-full bg-primary shrink-0" />
        <div data-enquiry-scroll className={`${scrollClass} ${step === 1 && enquiryNavigation ? "p-3 sm:p-5" : "p-4 sm:p-6"}`}>
      <EnquiryProgress
        current={state.service === 'other' && step >= 3 ? step - 1 : step}
        total={state.service === 'other' && step >= 3 ? 5 : 6}
        label={['Service', 'Service details', 'Location', 'Current situation', 'Timeline', 'Contact'][step - 1]}
        selected={step === 2 ? state.serviceLabel : step === 3 ? (state.service === 'other' ? state.serviceLabel : state.subserviceLabel) : step === 4 ? state.locationLabel : step === 5 ? state.processStatusLabel : step === 6 ? state.timelineLabel : undefined}
        crumbs={crumbs}
        onJump={(target) => goTo(target as Step, -1)}
        hideOnFirstStep
      />
      <AnimatePresence mode="wait" custom={direction} initial={false}>
      <motion.div
        key={step}
        className="fpl-enquiry-step"
        custom={direction}
        initial={reducedMotion ? false : { opacity: 0, x: direction * 28 }}
        animate={{ opacity: 1, x: 0 }}
        exit={reducedMotion || reviewBeforeWhatsApp ? undefined : { opacity: 0, x: direction * -28 }}
        transition={{ duration: reducedMotion ? 0 : 0.19, ease: [0.22, 1, 0.36, 1] }}
      >

      {pendingStepMessage !== null && reviewBeforeWhatsApp ? (
        <div data-question-transition className="flex min-h-[300px] flex-col items-center justify-center gap-4 px-3 text-center text-sm font-semibold text-navy">
          <span aria-hidden="true" className="fpl-enquiry-spinner size-12 shrink-0 rounded-full border-[3px] border-primary/20 border-t-primary" />
          {pendingStepMessage && <span className="min-w-0 break-words">{pendingStepMessage}</span>}
        </div>
      ) : (<>
      {/* ── Step 1 ── */}
      {step === 1 && (
        <div>
          <StepHeading className="text-base font-semibold text-gray-900 mb-2">What can we help you with?</StepHeading>
          <p className="mb-3 text-sm text-slate-500 sm:hidden">Free initial enquiry</p>
          <span className="mb-4 hidden items-center gap-1.5 rounded-full border border-primary/20 bg-primary/8 px-2.5 py-1 text-xs font-semibold text-primary sm:inline-flex">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          {enquiryNavigation}
          <div className="space-y-1.5 sm:space-y-2">
            {SERVICES.map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectService(s)} selected={pendingId === s.id} />
            ))}
          </div>
        </div>
      )}

      {/* ── Step 2 ── */}
      {step === 2 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(1)} />
          <StepHeading className="text-base font-semibold text-gray-900 mb-2">
            {state.service === 'immigration' && 'Which immigration service?'}
            {state.service === 'driving' && 'What do you need for driving?'}
            {state.service === 'language' && 'Which language service?'}
            {state.service === 'business' && 'What are you looking for?'}
            {state.service === 'studies' && 'Where are you in your studies?'}
            {state.service === 'other' && 'What do you need help with?'}
          </StepHeading>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          {state.service === 'immigration' && (
            <p className="text-xs text-gray-600 mb-2">Scroll to see all immigration services.</p>
          )}
          <div className="space-y-2">
            {(SUB_SERVICES[state.service] || []).map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectSubservice(s)} selected={pendingId === s.id} />
            ))}
          </div>
        </div>
      )}

      {/* ── Step 3 ── */}
      {step === 3 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(state.service === 'other' ? 1 : 2)} />
          <StepHeading className="text-base font-semibold text-gray-900 mb-2">Are you currently in Poland?</StepHeading>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          <div className="space-y-2">
            {LOCATION_OPTIONS.map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectLocation(s)} selected={pendingId === s.id} />
            ))}
          </div>
        </div>
      )}

      {/* ── Step 4 ── */}
      {step === 4 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(3)} />
          <StepHeading className="text-base font-semibold text-gray-900 mb-2">Where are you in the process?</StepHeading>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          <div className="space-y-2">
            {PROCESS_STATUS_OPTIONS.map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectProcessStatus(s)} selected={pendingId === s.id} />
            ))}
          </div>
        </div>
      )}

      {/* ── Step 5 ── */}
      {step === 5 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(4)} />
          <StepHeading className="text-base font-semibold text-gray-900 mb-2">How soon do you need us to get started?</StepHeading>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free initial enquiry
          </span>
          <div className="space-y-2">
            {TIMELINE_OPTIONS.map((s) => (
              <OptionButton key={s.id} option={s} onClick={() => selectTimeline(s)} selected={pendingId === s.id} />
            ))}
          </div>
        </div>
      )}

      {/* ── Step 6 ── */}
      {step === 6 && (
        <div>
          <BackButton disabled={emailOpened} onClick={() => goTo(5)} />
          <StepHeading className="text-base font-semibold text-gray-900 mb-2">Almost done — let's talk.</StepHeading>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Free enquiry; legal consultations are paid
          </span>

          {/* Summary */}
          <div className="bg-gray-50 rounded-xl p-3 mb-4 space-y-1">
            <p className="mb-2 text-xs font-semibold text-navy">Your enquiry so far</p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Service: </span>
              {state.service === 'other' ? state.serviceLabel : `${state.serviceLabel} — ${state.subserviceLabel}`}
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
            onClick={handleSubmit}
            disabled={emailOpened}
            className="w-full py-3.5 rounded-xl bg-[#25d366] text-navy text-sm font-bold tracking-wide disabled:cursor-wait disabled:opacity-60 hover:-translate-y-px hover:shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-150"
          >
            {reviewBeforeWhatsApp ? 'Prepare WhatsApp message' : 'Message us on WhatsApp'}
          </button>

          <button
            onClick={async () => {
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
            }}
            disabled={emailOpened}
            aria-busy={emailOpened}
            className="w-full mt-3 py-3.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold text-center hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 disabled:cursor-wait disabled:opacity-80"
          >
            {emailOpened ? <span role="status" className="inline-flex items-center justify-center gap-2"><span aria-hidden="true" className="fpl-enquiry-spinner size-4 rounded-full border-2 border-current border-r-transparent" />Sending your enquiry…</span> : 'Send us an email'}
          </button>
        </div>
      )}
      </>)}
      </motion.div>
      </AnimatePresence>
        </div>
      </div>
  );
  return (
    <EnquiryTouchFeedback>
      <div ref={desktopRoot}>
        <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{reviewStage === 'preparing' ? reviewLines[reviewProgress - 1] : reviewStage === 'summary' ? 'Your enquiry summary is ready. Continue on WhatsApp or edit answers.' : pendingStepMessage === null ? '' : pendingStepMessage || 'Next question loading.'}</span>
        {content}
      </div>
    </EnquiryTouchFeedback>
  );
}
