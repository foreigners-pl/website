'use client';

import { useRef, useState } from 'react';
import { employeeCountOptions, companyAssistanceOptions } from '@/lib/content/company-enquiry';

const empty = { name: '', company: '', location: '', employeeCount: '', assistance: '', email: '', comments: '' };
const fieldClass = 'w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-primary';
const labelClass = 'block text-xs font-semibold text-gray-700 mb-1.5';

type CompanyEnquiryFormProps = { initialAssistance?: (typeof companyAssistanceOptions)[number] };

export default function CompanyEnquiryForm({ initialAssistance }: CompanyEnquiryFormProps) {
  const [fields, setFields] = useState<typeof empty>(() => ({ ...empty, assistance: initialAssistance ?? '' }));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);
  const sending = useRef(false);

  const update = (key: keyof typeof empty, value: string) => {
    setFields(prev => ({ ...prev, [key]: value }));
    setError('');
  };

  const validate = (viaEmail: boolean) => {
    if (!fields.name.trim() || !fields.company.trim() || !fields.location.trim() || !fields.employeeCount || !fields.assistance) {
      setError('Please enter your name, company, location, employee count and type of assistance.');
      return false;
    }
    if (viaEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      setError('Please enter a valid work email to send an email enquiry.');
      return false;
    }
    return true;
  };

  const handleWhatsApp = () => {
    if (sending.current || !validate(false)) return;
    const lines = [
      'Hello Foreigners.pl team, I would like to discuss immigration support for our company.',
      '', 'Contact: ' + fields.name.trim(), 'Company: ' + fields.company.trim(),
      'Company location: ' + fields.location.trim(), 'Employees needing support: ' + fields.employeeCount,
      'Assistance: ' + fields.assistance,
      ...(fields.email.trim() ? ['Work email: ' + fields.email.trim()] : []),
      ...(fields.comments.trim() ? ['Additional details: ' + fields.comments.trim()] : []),
      '', 'Could you advise on the scope of cooperation and provide a tailored quote?'
    ];
    const url = 'https://wa.me/48736286264?text=' + encodeURIComponent(lines.join('\n'));
    setWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmail = async () => {
    if (sending.current || !validate(true)) return;
    sending.current = true;
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/questionnaire-email', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyEnquiry: fields }),
      });
      if (!response.ok) throw new Error('Could not submit enquiry');
      const result = await response.json();
      if (result.success !== true) throw new Error('Could not submit enquiry');
      setSent(true);
    } catch {
      setError('The email could not be submitted. Please try WhatsApp instead or email connect@foreigners.pl.');
    } finally {
      sending.current = false;
      setBusy(false);
    }
  };

  const reset = () => { setFields({ ...empty, assistance: initialAssistance ?? '' }); setError(''); setSent(false); setWhatsAppUrl(null); };

  if (sent || whatsAppUrl) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="h-1 w-full bg-primary" />
        <div className="p-8 text-center text-gray-800">
          <p className="text-lg font-bold mb-2">{whatsAppUrl ? 'Complete your enquiry in WhatsApp' : 'Company enquiry submitted'}</p>
          <p className="text-sm text-gray-500">{whatsAppUrl ? 'Your draft includes the company details. Press Send in WhatsApp to complete your enquiry.' : 'Thank you. Our team will review your message and get back to you.'}</p>
          {whatsAppUrl && <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="block mt-4 text-sm font-semibold text-primary underline">Open WhatsApp</a>}
          <button type="button" onClick={reset} className="mt-6 text-sm text-gray-600 underline">Start over</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden text-gray-800">
      <div className="h-1 w-full bg-primary" />
      <div className="p-5 sm:p-8">
        <h3 className="text-lg font-bold mb-1 text-gray-900">Request a Company Quote</h3>
        <p className="text-sm text-gray-500 mb-4">Tell us what your HR team needs. We can discuss the appropriate cooperation model.</p>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="b2b-name">Contact name *</label>
            <input id="b2b-name" required aria-required="true" autoComplete="name" maxLength={100} value={fields.name} onChange={e => update('name', e.target.value)} placeholder="Your full name" className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-company">Company name *</label>
            <input id="b2b-company" required aria-required="true" autoComplete="organization" maxLength={160} value={fields.company} onChange={e => update('company', e.target.value)} placeholder="Company / organisation" className={fieldClass} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="b2b-location">Company location *</label>
              <input id="b2b-location" required aria-required="true" maxLength={100} value={fields.location} onChange={e => update('location', e.target.value)} placeholder="e.g. Katowice" className={fieldClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="b2b-count">Employees needing help *</label>
              <select id="b2b-count" required aria-required="true" value={fields.employeeCount} onChange={e => update('employeeCount', e.target.value)} className={fieldClass}>
                <option value="">Select</option>
                {employeeCountOptions.map(option => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-assistance">Type of assistance *</label>
            <select id="b2b-assistance" required aria-required="true" value={fields.assistance} onChange={e => update('assistance', e.target.value)} className={fieldClass}>
              <option value="">What do you need help with?</option>
              {companyAssistanceOptions.map(option => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-email">Work email (required for email enquiries)</label>
            <input id="b2b-email" type="email" autoComplete="email" maxLength={254} value={fields.email} onChange={e => update('email', e.target.value)} placeholder="you@company.com" className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-comments">Additional details (optional)</label>
            <textarea id="b2b-comments" maxLength={1000} rows={3} value={fields.comments} onChange={e => update('comments', e.target.value)} placeholder="Hiring plans, permit renewals or other needs" className={fieldClass + ' resize-y'} />
          </div>
          <p className="text-xs text-gray-500">Please do not include employee passports or personal identification details. See our <a className="text-primary underline" href="/privacy-policy">Privacy Policy</a>.</p>
        </div>
        {error && <p role="alert" className="mt-3 text-xs text-red-700">{error}</p>}
        <button type="button" onClick={handleWhatsApp} disabled={busy} className="w-full mt-4 py-3.5 rounded-xl bg-[#25d366] text-white text-sm font-bold hover:-translate-y-px transition-all disabled:opacity-50">Message us on WhatsApp</button>
        <button type="button" onClick={handleEmail} disabled={busy} className="w-full mt-3 py-3.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold hover:bg-gray-50 disabled:opacity-50">{busy ? 'Sending…' : 'Send us an email'}</button>
      </div>
    </div>
  );
}
