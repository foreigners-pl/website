export default function CampaignPrivacyNotice({draft=false}:{draft?:boolean}){
 return <section aria-label="Tagged link analytics" className="my-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed">
  <h2 className="mb-2 text-base font-semibold">{draft?'Proposed privacy notice / Projekt informacji o prywatności':'Tagged link analytics / Analityka oznaczonych linków'}</h2>
  <p lang="en">If you accept analytics, we count visits from tagged links such as Instagram or TikTok. A random retry code is kept for about one day to avoid duplicate counts. We keep daily totals without visitor identifiers. This feature does not record IP addresses, device fingerprints, or track you across websites.</p>
  <p lang="pl" className="mt-3">Jeśli wyrazisz zgodę na analitykę, zliczamy wizyty z oznaczonych linków, np. z Instagrama lub TikToka. Losowy kod ponowienia przechowujemy przez około jeden dzień, aby uniknąć podwójnego zliczania. Zachowujemy dzienne sumy bez identyfikatorów odwiedzających. Ta funkcja nie zapisuje adresów IP ani cyfrowych odcisków urządzeń i nie śledzi Cię w innych witrynach.</p>
 </section>;
}
