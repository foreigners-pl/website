import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import Logo from '@/components/ui/Logo';
import CompanyEnquiryForm from '@/components/ui/CompanyEnquiryForm';
import { SITE, organizationReference, jsonLd, breadcrumbs } from '@/lib/structured-data';

const path = '/pl/dla-firm';
const pageUrl = SITE + path;
const title = 'Legalizacja zatrudnienia cudzoziemców dla firm | Foreigners.pl';
const description = 'Obsługa imigracyjna dla pracodawców i działów HR: zezwolenia na pracę, wizy, karty pobytu, MOS i dokumenty pracowników. Katowice, Śląsk i cała Polska. Poproś o wycenę.';
export const metadata: Metadata = {
  title, description, alternates: { canonical: path, languages: { en: '/companies', pl: path, 'x-default': '/companies' } },
  openGraph: { title, description, url: pageUrl, siteName: 'Foreigners.pl', locale: 'pl_PL', alternateLocale: ['en_US'], type: 'website', images: ['/branding/logo.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/branding/logo.png'] },
};
const official = {
  mos: 'https://www.gov.pl/web/udsc/info-mos',
  annex: 'https://www.mos.cudzoziemcy.gov.pl/jak-zaczac/',
  work: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/principles-general/introduction/',
  visa: 'https://www.gov.pl/web/udsc-en/visas',
  single: 'https://mos.cudzoziemcy.gov.pl/kategorie-informacji/mozliwosci-legalizacji/spoza-ue-kontynuacja-pobytu/zezwolenie-czasowy/praca/zezwolenie-jednolite/',
};

const services = [
  {title:'Zezwolenia na pracę dla cudzoziemców', description:'Pomagamy ustalić odpowiednią podstawę zatrudnienia i przygotować dokumentację pracodawcy, w tym wnioski o zezwolenia na pracę lub inne właściwe procedury.', features:['Ocena sytuacji pracownika','Dokumentacja wniosku','Wsparcie przy uzupełnieniach'], link:'/pl/dla-firm/zezwolenia-na-prace'},
  {title:'Wizy pracownicze', description:'Wsparcie przy przygotowaniu dokumentów dotyczących zatrudnienia i procedury wizowej dla osób, które mają przyjechać do Polski do pracy.', features:['Ustalenie właściwej ścieżki','Dokumenty od pracodawcy','Przygotowanie do procedury konsularnej'],link:'/pl/dla-firm/wizy-pracownicze'},
  {title:'Karty pobytu dla pracowników (TRC)', description:'Pomoc w sprawach zezwoleń na pobyt czasowy i pracę, nowych wniosków, przedłużeń oraz spraw już prowadzonych.', features:['Wnioski w systemie MOS','Załącznik nr 1 od pracodawcy','Dokumenty i korespondencja'],link:'/pl/dla-firm/karty-pobytu-pracownikow'},
  {title:'Weryfikacja dokumentów przed zatrudnieniem',description:'Pomagamy zespołowi HR sprawdzić podstawę legalnego pobytu i wykonywania pracy oraz ustalić dokumenty potrzebne przed rozpoczęciem zatrudnienia.',features:['Weryfikacja podstawy pobytu i pracy','Ocena warunków zatrudnienia','Lista dokumentów do przygotowania'],link:'/pl/dla-firm/legalnosc-zatrudnienia'},
  {title:'Bieżąca obsługa imigracyjna działów HR',description:'Ustalamy zakres współpracy przy obsłudze cudzoziemców, w tym planowanie przedłużeń dokumentów i wsparcie w przypadku zmian warunków pracy.',features:['Planowanie terminów ważności','Zmiany zatrudnienia','Pomoc w uzgodnionych sprawach'],link:'/pl/dla-firm/legalnosc-zatrudnienia'},
  {title:'Wsparcie pracowników i ich rodzin',description:'W ramach naszej szerszej oferty możemy omówić także sprawy pobytowe członków rodziny, tłumaczenia i inne formalności związane z życiem w Polsce.',features:['Sprawy rodzinne i pobytowe','Tłumaczenia i dokumenty','Konsultacje indywidualne'],link:'/services/immigration'},
];

const steps = [
  ['Opisz potrzeby firmy','Podaj lokalizację, liczbę pracowników i etap zatrudnienia lub spraw pobytowych. Na tym etapie nie potrzebujemy dokumentów tożsamości.'],
  ['Ustal zakres i wycenę','Omawiamy właściwe procedury, podział obowiązków i koszt uzgodnionych usług.'],
  ['Przygotuj dokumenty','Pracodawca dostarcza informacje o zatrudnieniu, a pracownik przygotowuje dokumenty osobiste i dopełnia wymaganych formalności. Wspieramy obie strony w uzgodnionym zakresie.'],
  ['Kontynuuj współpracę','Pomagamy przy uzgodnionych uzupełnieniach, zmianach lub przedłużeniach. Decyzje i terminy pozostają w gestii właściwych organów.'],
];

const faqs = [
  {q:'Czy Foreigners.pl pomaga w legalizacji zatrudnienia cudzoziemców w Polsce?',a:<>Tak. Wspieramy firmy po wyborze kandydata lub przy zatrudnianiu obecnych pracowników. Pomagamy przy dokumentacji pobytowej i dotyczącej pracy. Nie prowadzimy rekrutacji ani pośrednictwa pracy.</>},
  {q:'Czy każdy cudzoziemiec potrzebuje zezwolenia na pracę?',a:<>Nie. Podstawa wykonywania pracy zależy m.in. od obywatelstwa, statusu pobytowego i warunków zatrudnienia. W niektórych sytuacjach zezwolenie nie jest wymagane. <a href={official.work} className="text-primary underline">Oficjalne informacje dla pracodawców (EN).</a></>},
  {q:'Czy zezwolenie na pracę wystarcza do rozpoczęcia zatrudnienia?',a:<>Nie zawsze. Należy również sprawdzić, czy pobyt jest legalny i czy jego podstawa pozwala na wykonywanie danej pracy. Warunki zatrudnienia muszą odpowiadać właściwym wymogom. <a href={official.work} className="text-primary underline">Zasady legalnego zatrudnienia (EN).</a></>},
  {q:'Jaką rolę pełni pracodawca w procedurze MOS?',a:<>W przypadku wniosku o pobyt czasowy i pracę pracodawca wypełnia i podpisuje elektronicznie załącznik nr 1. Cudzoziemiec składa własny wniosek w MOS. Pomagamy przygotować dokumentację i ustalić zadania obu stron. <a href={official.annex} className="text-primary underline">Instrukcje portalu MOS.</a></>},
  {q:'Czy obsługujecie sprawy wizowe pracowników z zagranicy?',a:<>Tak, w uzgodnionym zakresie pomagamy przygotować dokumenty związane z zatrudnieniem oraz z procedurą wizową. Wniosek rozpatruje właściwy konsul. <a href={official.visa} className="text-primary underline">Informacje urzędowe o wizach (EN).</a></>},
  {q:'Czy firma może zlecić obsługę kilku lub kilkudziesięciu pracowników?',a:<>Możemy omówić pojedyncze sprawy lub model stałej współpracy dla większej liczby pracowników. Wycena zależy od zakresu, liczby spraw i ich złożoności.</>},
  {q:'Czy działacie w Katowicach, na Śląsku i w Warszawie?',a:<>Tak. Foreigners.pl ma siedzibę w Katowicach i wspiera klientów w całej Polsce, w tym w Warszawie. W zależności od sprawy ustalamy możliwości obsługi zdalnej lub osobistej.</>},
  {q:'Czy gwarantujecie uzyskanie zezwolenia lub określony termin?',a:<>Nie. Pomagamy przygotować sprawy i dokumentację, ale o decyzji i terminie rozstrzyga właściwy organ. Pracodawca i pracownik odpowiadają za swoje obowiązki prawne.</>},
];

const structured = { '@context':'https://schema.org', '@graph': [
  { '@type':'Service', '@id':pageUrl+'#service', name:'Legalizacja zatrudnienia cudzoziemców dla firm', description, inLanguage:'pl', serviceType:'Obsługa imigracyjna dla pracodawców',url:pageUrl,provider:organizationReference,areaServed:{'@type':'Country',name:'Polska'},audience:{'@type':'BusinessAudience',audienceType:'Pracodawcy i działy HR'} },
  breadcrumbs([{name:'Strona główna',item:SITE+'/'},{name:'Dla firm',item:pageUrl}]),
]};
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary';
function Heading({label,title,description}:{label:string;title:string;description?:string}) {
  return <div className="mb-8 max-w-3xl"><p className="mb-3 text-eyebrow font-semibold text-primary">{label}</p><h2 className="font-display text-3xl leading-tight text-navy md:text-5xl">{title}</h2>{description && <p className="mt-4 text-lg leading-relaxed text-gray-600">{description}</p>}</div>;
}

export default function PolishCompaniesPage() {
 return <div lang="pl">
  <header className="sticky top-0 z-[100] border-b border-gray-100 bg-white/95 backdrop-blur">
    <Container><nav aria-label="Nawigacja" className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
      <Link href="/" aria-label="Foreigners.pl – strona główna"><Logo /></Link>
      <div className="flex items-center gap-3 sm:gap-5"><a href="#uslugi" className="hidden text-sm font-medium text-navy hover:text-primary sm:block">Usługi</a><a href="#pytania" className="hidden text-sm font-medium text-navy hover:text-primary sm:block">FAQ</a><Link href="/companies" hrefLang="en" lang="en" className="text-sm font-semibold text-primary underline">English</Link><a href="#zapytanie" className={button+' bg-navy text-white hover:bg-navy-hover'}>Kontakt</a></div>
    </nav></Container>
  </header>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(structured)}} />
  <main className="min-h-screen bg-[#f7f7f7]">
    <section className="bg-gradient-to-br from-white via-[#faf9f7] to-red-50/50 pb-14 pt-8 md:pb-20 md:pt-10">
      <Container>
       <nav aria-label="Ścieżka nawigacji" className="mb-9 flex flex-wrap items-center gap-2 text-sm text-gray-500 md:mb-12"><Link href="/">Strona główna</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-medium text-navy">Dla firm</span></nav>
       <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div><p className="mb-5 inline-flex rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">DLA PRACODAWCÓW I DZIAŁÓW HR</p>
          <h1 className="font-display text-[40px] leading-[1.08] tracking-tight text-navy sm:text-[51px] lg:text-[60px]">Legalizacja zatrudnienia <span className="text-primary">cudzoziemców</span> dla firm.</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600 md:text-xl">Foreigners.pl pomaga pracodawcom w formalnościach związanych z zatrudnieniem i pobytem zagranicznych pracowników w Polsce. Zezwolenia na pracę, wizy, karty pobytu i bieżąca obsługa imigracyjna dla HR.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row"><a href="#zapytanie" className={button+' bg-navy text-white hover:bg-navy-hover'}>Poproś o wycenę <span aria-hidden="true">→</span></a><a href="#uslugi" className={button+' border border-gray-300 bg-white text-navy hover:border-primary'}>Zobacz usługi</a></div>
          <p className="mt-6 text-sm font-medium text-gray-600">Katowice i Śląsk · Warszawa · Obsługa w całej Polsce</p>
        </div>
        <div className="rounded-3xl bg-navy p-5 text-white shadow-xl sm:p-8"><p className="mb-2 text-xs font-semibold tracking-[0.14em] text-red-200 uppercase">Współpraca B2B</p><h2 className="font-display text-2xl text-white sm:text-3xl">W jakiej sytuacji jest Twoja firma?</h2><div className="mt-6 space-y-3">
          {[
            ['Zatrudniasz nową osobę z zagranicy','Ustal dokumenty potrzebne przed planowanym rozpoczęciem pracy.'],
            ['Zatrudniasz już cudzoziemców','Uporządkuj sprawy pobytowe, przedłużenia i zmiany warunków zatrudnienia.'],
            ['Szukasz partnera dla działu HR','Ustal zakres współpracy przy pojedynczych sprawach lub regularnej obsłudze.'],
          ].map(([q,a],i)=><div key={q} className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 font-semibold text-red-100">0{i+1}</span><div><h3 className="font-semibold text-white">{q}</h3><p className="mt-1 text-sm leading-relaxed text-gray-200">{a}</p></div></div>)}</div><a href="#zapytanie" className={button+' mt-5 w-full bg-white text-navy hover:bg-red-50'}>Porozmawiajmy o Twojej firmie →</a></div>
       </div>
      </Container>
    </section>
    <section id="uslugi" className="scroll-mt-24 bg-white py-14 md:py-20"><Container><Heading label="Nasze usługi" title="Obsługa cudzoziemców dla firm" description="Pomagamy w formalnościach po wyborze pracownika. Nie jesteśmy agencją rekrutacyjną ani pośrednikiem pracy."/>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map(s=><article key={s.title} className="rounded-2xl border border-gray-200 bg-[#fafafa] p-6"><h3 className="font-display text-2xl text-navy">{s.title}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{s.description}</p><ul className="mt-4 space-y-2 text-sm text-gray-700">{s.features.map(f=><li key={f} className="flex gap-2"><span aria-hidden="true" className="font-bold text-primary">✓</span>{f}</li>)}</ul><Link href={s.link} hrefLang={s.link.startsWith("/pl/") ? "pl" : "en"} className="mt-5 inline-block text-sm font-semibold text-primary underline">{s.link.startsWith('/pl/') ? 'Szczegóły usługi →' : 'Szczegóły usługi (EN) →'}</Link></article>)}</div>
      <div className="mt-7 rounded-2xl border border-red-200 bg-red-50/60 p-5 text-gray-700"><p className="font-semibold text-navy">Elektroniczne wnioski pobytowe i MOS</p><p className="mt-2 text-sm leading-relaxed">Od 27 kwietnia 2026 r. większość nowych wniosków o zezwolenia pobytowe składa się elektronicznie w MOS. Przy zezwoleniu na pobyt czasowy i pracę pracodawca przygotowuje załącznik nr 1, a pracownik składa własny wniosek. <a className="text-primary underline" href={official.mos}>Aktualne informacje Urzędu do Spraw Cudzoziemców.</a></p></div>
    </Container></section>
    <section className="py-14 md:py-20"><Container><Heading label="Jak wygląda współpraca" title="Jasny proces od pierwszego kontaktu"/><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([q,a],i)=><article key={q} className="rounded-2xl border border-gray-200 bg-white p-6"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-white">{i+1}</span><h3 className="font-display text-xl text-navy">{q}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">{a}</p></article>)}</div></Container></section>
    <section className="bg-white py-14 md:py-20"><Container><div className="grid gap-8 lg:grid-cols-2 lg:gap-12"><div><Heading label="Dla HR i pracodawców" title="Co przygotować na początek?" description="Dokładna lista zależy od sytuacji zatrudnionych osób i właściwej procedury."/><ul className="space-y-3 text-gray-700">{['Nazwa firmy, lokalizacja i dane kontaktowe','Liczba pracowników, których dotyczy sprawa','Rodzaj zatrudnienia i planowane terminy','Ogólne informacje o podstawie pobytu i pracy','Informacja o zbliżających się terminach ważności dokumentów'].map(t=><li key={t} className="flex gap-3"><span aria-hidden="true" className="font-bold text-primary">✓</span>{t}</li>)}</ul></div><div className="rounded-3xl border border-gray-200 bg-[#faf9f7] p-6 md:p-8"><p className="mb-2 text-eyebrow font-semibold text-primary">Wycena dla firmy</p><h2 className="font-display text-3xl text-navy">Zakres i koszt ustalamy przed rozpoczęciem współpracy.</h2><p className="mt-4 leading-relaxed text-gray-600">Możemy przygotować indywidualną ofertę lub omówić stałą obsługę. Opłaty urzędowe, tłumaczenia i dodatkowe usługi rozliczamy zgodnie z uzgodnionym zakresem.</p><a href="#zapytanie" className={button+' mt-6 w-full bg-navy text-white hover:bg-navy-hover'}>Poproś o indywidualną wycenę →</a></div></div></Container></section>
    <section id="pytania" className="scroll-mt-24 py-14 md:py-20"><Container><div className="mx-auto max-w-4xl"><Heading label="Najczęściej zadawane pytania" title="Legalizacja pobytu i pracy cudzoziemców – pytania pracodawców"/><div className="space-y-3">{faqs.map(f=><details key={f.q} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy focus-visible:outline-primary [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45">+</span></summary><div className="mt-3 border-t border-gray-100 pt-3 leading-relaxed text-gray-600">{f.a}</div></details>)}</div><p className="mt-6 text-xs leading-relaxed text-gray-500">Informacje ogólne zweryfikowano w źródłach urzędowych w grudniu 2026 r. Każdą sytuację należy oceniać indywidualnie. Zobacz również <a href={official.single} className="underline">oficjalną informację o zezwoleniu na pobyt czasowy i pracę.</a></p></div></Container></section>
    <section className="bg-white py-10"><Container><div className="rounded-2xl border border-gray-200 bg-[#fafafa] p-6"><h2 className="font-display text-2xl text-navy">Poradniki dla pracodawców</h2><p className="mt-3 text-sm text-gray-600">Praktyczne poradniki dla działów HR są obecnie dostępne po angielsku.</p><Link href="/blog/hiring-foreign-employees-poland-2027-hr-checklist" hrefLang="en" className="mt-4 block font-semibold text-primary underline">Lista kontrolna zatrudnienia cudzoziemców w 2027 r. (EN) →</Link><Link href="/blog/category/companies" hrefLang="en" className="mt-3 block font-semibold text-primary underline">Wszystkie poradniki dla firm (EN) →</Link></div></Container></section>
    <section id="zapytanie" className="scroll-mt-24 bg-gradient-to-br from-primary to-red-700 py-14 text-white md:py-20"><Container><div className="grid gap-10 lg:grid-cols-2 lg:items-center"><div><p className="mb-3 text-eyebrow font-semibold text-red-100">DLA FIRM</p><h2 className="font-display text-3xl leading-tight text-white md:text-5xl">Porozmawiajmy o obsłudze Twoich pracowników.</h2><p className="mt-4 text-lg leading-relaxed text-white/90">Napisz, ilu pracowników potrzebuje pomocy i jakiej dokumentacji dotyczy sprawa. Ustalimy dalsze kroki i zakres współpracy.</p></div><div className="mx-auto w-full max-w-md lg:mx-0 lg:ml-auto"><CompanyEnquiryForm locale="pl"/></div></div></Container></section>
  </main>
  <footer className="border-t border-gray-200 bg-white py-8"><Container><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><Link href="/"><Logo/></Link><p className="mt-2 text-sm text-gray-600">Foreigners.pl · Katowice, Polska</p></div><div className="flex flex-wrap items-center gap-4 text-sm text-gray-700"><a href="mailto:connect@foreigners.pl">connect@foreigners.pl</a><Link href="/privacy-policy">Polityka prywatności (EN)</Link><Link href="/terms-of-service">Regulamin (EN)</Link><Link href="/companies" hrefLang="en" lang="en">English</Link></div></div></Container></footer>
 </div>;
}
