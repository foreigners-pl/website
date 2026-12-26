'use client';
import { trackWhatsAppHandoff } from '@/lib/track-traffic';

import { useRef, useState } from 'react';
import { employeeCountOptions, companyAssistanceOptions } from '@/lib/content/company-enquiry';

const empty = { name: '', company: '', location: '', employeeCount: '', assistance: '', email: '', comments: '' };
const fieldClass = 'w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-base md:text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-primary';
const labelClass = 'block text-xs font-semibold text-gray-700 mb-1.5';

type CompanyEnquiryFormProps = { initialAssistance?: (typeof companyAssistanceOptions)[number]; locale?: 'en' | 'pl' };

export default function CompanyEnquiryForm({ initialAssistance, locale = 'en' }: CompanyEnquiryFormProps) {
  const t = (en: string, pl: string) => locale === 'pl' ? pl : en;
  const assistanceLabel = (option: string) => locale === 'pl' ? ({ 'Work permit assistance': 'Zezwolenia na pracę', 'Employment-related visa support': 'Wizy pracownicze', 'Employee residence card (TRC)': 'Zezwolenia na pobyt i pracę (karta pobytu)', 'Onboarding and document checks': 'Weryfikacja dokumentów i zatrudnienie', 'Ongoing immigration support': 'Bieżąca obsługa imigracyjna', 'Multiple services / not sure yet': 'Kilka usług / jeszcze nie wiem' } as Record<string,string>)[option] ?? option : option;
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
      setError(t("Please enter your name, company, location, employee count and type of assistance.", "Podaj imię i nazwisko, nazwę firmy, lokalizację, liczbę pracowników i rodzaj wsparcia."));
      return false;
    }
    if (viaEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      setError(t("Please enter a valid work email to send an email enquiry.", "Aby wysłać zapytanie e-mailem, podaj poprawny służbowy adres e-mail."));
      return false;
    }
    return true;
  };

  const handleWhatsApp = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (sending.current || !validate(false)) return;
    const lines = [
      t("Hello Foreigners.pl team, I would like to discuss immigration support for our company.", "Dzień dobry, chciałbym omówić obsługę imigracyjną dla naszej firmy."),
      '', t("Contact: ", "Osoba kontaktowa: ") + fields.name.trim(), t("Company: ", "Firma: ") + fields.company.trim(),
      t("Company location: ", "Lokalizacja firmy: ") + fields.location.trim(), t("Employees needing support: ", "Liczba pracowników: ") + (fields.employeeCount === 'Not sure yet' ? t(fields.employeeCount, 'Jeszcze nie wiem') : fields.employeeCount),
      t("Assistance: ", "Rodzaj wsparcia: ") + assistanceLabel(fields.assistance),
      ...(fields.email.trim() ? [t("Work email: ", "Służbowy e-mail: ") + fields.email.trim()] : []),
      ...(fields.comments.trim() ? [t("Additional details: ", "Dodatkowe informacje: ") + fields.comments.trim()] : []),
      '', t("Could you advise on the scope of cooperation and provide a tailored quote?", "Proszę o informację o możliwym zakresie współpracy i indywidualną wycenę.")
    ];
    const url = 'https://wa.me/48736286264?text=' + encodeURIComponent(lines.join('\n'));
    setWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    trackWhatsAppHandoff(event.nativeEvent.isTrusted);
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
      setError(t("The email could not be submitted. Please try WhatsApp instead or email connect@foreigners.pl.", "Nie udało się wysłać zapytania. Spróbuj przez WhatsApp lub napisz na connect@foreigners.pl."));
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
          <p role="status" className="text-lg font-bold mb-2">{whatsAppUrl ? t("Complete your enquiry in WhatsApp", "Dokończ wysyłanie zapytania w WhatsApp") : t("Company enquiry submitted", "Zapytanie zostało wysłane")}</p>
          <p className="text-sm text-gray-500">{whatsAppUrl ? t("Your draft includes the company details. Press Send in WhatsApp to complete your enquiry.", "Wiadomość zawiera dane firmy. Naciśnij Wyślij w WhatsApp, aby wysłać zapytanie.") : t("Thank you. Our team will review your message and get back to you.", "Dziękujemy. Nasz zespół zapozna się z wiadomością i skontaktuje się z Tobą.")}</p>
          {whatsAppUrl && <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="block mt-4 text-sm font-semibold text-primary underline">{t("Open WhatsApp", "Otwórz WhatsApp")}</a>}
          <button type="button" onClick={reset} className="mt-6 text-sm text-gray-600 underline">{t("Start over", "Wypełnij ponownie")}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden text-gray-800">
      <div className="h-1 w-full bg-primary" />
      <div className="p-5 sm:p-8">
        <h3 className="text-lg font-bold mb-1 text-gray-900">{t("Request a Company Quote", "Poproś o wycenę dla firmy")}</h3>
        <p className="text-sm text-gray-500 mb-4">{t("Tell us what your HR team needs. We can discuss the appropriate cooperation model.", "Opisz potrzeby swojego działu HR. Omówimy odpowiedni zakres współpracy.")}</p>
        <div className="space-y-3" aria-busy={busy}>
          <div>
            <label className={labelClass} htmlFor="b2b-name">{t("Contact name *", "Imię i nazwisko *")}</label>
            <input id="b2b-name" required aria-required="true" autoComplete="name" maxLength={100} value={fields.name} onChange={e => update('name', e.target.value)} placeholder={t("Your full name", "Imię i nazwisko")} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-company">{t("Company name *", "Nazwa firmy *")}</label>
            <input id="b2b-company" required aria-required="true" autoComplete="organization" maxLength={160} value={fields.company} onChange={e => update('company', e.target.value)} placeholder={t("Company / organisation", "Firma / organizacja")} className={fieldClass} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="b2b-location">{t("Company location *", "Lokalizacja firmy *")}</label>
              <input id="b2b-location" required aria-required="true" maxLength={100} value={fields.location} onChange={e => update('location', e.target.value)} placeholder={t("e.g. Katowice", "np. Katowice")} className={fieldClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="b2b-count">{t("Employees needing help *", "Liczba pracowników *")}</label>
              <select id="b2b-count" required aria-required="true" value={fields.employeeCount} onChange={e => update('employeeCount', e.target.value)} className={fieldClass}>
                <option value="">{t("Select", "Wybierz")}</option>
                {employeeCountOptions.map(option => <option key={option} value={option}>{option === 'Not sure yet' ? t(option, 'Jeszcze nie wiem') : option}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-assistance">{t("Type of assistance *", "Rodzaj wsparcia *")}</label>
            <select id="b2b-assistance" required aria-required="true" value={fields.assistance} onChange={e => update('assistance', e.target.value)} className={fieldClass}>
              <option value="">{t("What do you need help with?", "W czym możemy pomóc?")}</option>
              {companyAssistanceOptions.map(option => <option key={option} value={option}>{assistanceLabel(option)}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-email">{t("Work email (required for email enquiries)", "Służbowy e-mail (wymagany przy wysyłce e-mailem)")}</label>
            <input id="b2b-email" type="email" autoComplete="email" maxLength={254} value={fields.email} onChange={e => update('email', e.target.value)} placeholder={t("you@company.com", "kontakt@firma.pl")} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="b2b-comments">{t("Additional details (optional)", "Dodatkowe informacje (opcjonalnie)")}</label>
            <textarea id="b2b-comments" maxLength={1000} rows={3} value={fields.comments} onChange={e => update('comments', e.target.value)} placeholder={t("Hiring plans, permit renewals or other needs", "Plany zatrudnienia, przedłużenia zezwoleń lub inne potrzeby")} className={fieldClass + ' resize-y'} />
          </div>
          <p className="text-xs text-gray-500">{t("Please do not include employee passports or personal identification details. See our ", "Nie podawaj numerów paszportów ani innych danych identyfikacyjnych pracowników. Zobacz naszą ")}<a className="text-primary underline" href="/privacy-policy">{t("Privacy Policy", "politykę prywatności (EN)")}</a>.</p>
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">{busy ? t("Sending your enquiry. Please wait.", "Wysyłanie zapytania. Proszę czekać.") : ''}</p>
        {error && <p role="alert" className="mt-3 text-xs text-red-700">{error}</p>}
        <button type="button" onClick={handleWhatsApp} disabled={busy} className="w-full mt-4 py-3.5 rounded-xl bg-[#25d366] text-navy text-sm font-bold hover:-translate-y-px transition-all disabled:opacity-50">{t("Message us on WhatsApp", "Napisz do nas na WhatsApp")}</button>
        <button type="button" onClick={handleEmail} disabled={busy} className="w-full mt-3 py-3.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-bold hover:bg-gray-50 disabled:opacity-50">{busy ? t("Sending…", "Wysyłanie…") : t("Send us an email", "Wyślij zapytanie e-mailem")}</button>
      </div>
    </div>
  );
}
