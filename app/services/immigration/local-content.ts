import type { Metadata } from 'next';

const root = 'https://foreigners.pl';

export const locations = {
  katowice: {
    city: 'Katowice',
    region: 'Silesia (Śląskie)',
    authority: 'Silesian Voivodeship Office (Śląski Urząd Wojewódzki)',
    route: '/services/immigration/trc-katowice',
    address: 'ul. 3 Maja 31/4, 40-097 Katowice, Poland',
    street: 'ul. 3 Maja 31/4',
    postal: '40-097',
    locality: 'Katowice',
    title: 'TRC Assistance in Katowice | Karta Pobytu Help',
    description: 'Need help with a temporary residence permit in Katowice or Silesia? Meet Foreigners.pl by appointment or get remote support with first applications and pending cases.',
    intro: 'Living or working in Katowice or elsewhere in Silesia? Our Katowice office is available for scheduled consultations. Get help preparing documents, understanding MOS filing and reviewing an existing residence case.',
    localHeading: 'Applying for residence in Silesia?',
    localText: 'Residence cases for applicants living in Silesia are generally handled by the Silesian Voivodeship Office. First confirm which office is responsible for your address. For ordinary new residence permit applications, use the MOS procedure introduced in April 2026. For a pending case, consult your correspondence and the office’s instructions rather than filing a duplicate application.',
    resources: [
      { title: 'Silesian office: MOS filing instructions', text: 'The regional office explains how the new online submission process works.', href: 'https://www.katowice.uw.gov.pl/usluga/cudzoziemcy/mos-skladanie-wnioskow-o-udzielenie-zezwolenia-na-pobyt-w-polsce-w-formie-elektronicznej-od-27-04-2026-r' },
      { title: 'Silesian office: customer information', text: 'Check the relevant information point, contact channels and current arrangements before visiting the authority.', href: 'https://www.katowice.uw.gov.pl/biuro-obslugi-klienta' },
      { title: 'Silesian office: delays and remedies', text: 'Read the authority’s notice on processing deadlines and possible formal steps in delayed cases.', href: 'https://www.katowice.uw.gov.pl/usluga/cudzoziemcy/przyspieszenie-postepowania-ponaglenia-skargi' },
    ],
    questions: [
      { q: 'I live near Katowice but work in another Silesian city. Where do I apply?', a: 'The competent authority depends on your actual place of residence and circumstances, not simply the location of your employer. We can discuss your situation and which office is relevant before you apply.' },
      { q: 'Can I visit the Foreigners.pl Katowice office without an appointment?', a: 'No. Contact our team to arrange a visit to 3 Maja 31/4. The location is separate from the government immigration office.' },
      { q: 'I received a letter from the Silesian Voivodeship Office. Can you help?', a: 'Yes, we can discuss what the letter asks for and possible assistance. Check the date of service and the stated response deadline, and contact us promptly.' },
    ],
    other: { city: 'Warsaw', route: '/services/immigration/trc-warsaw' },
  },
  warsaw: {
    city: 'Warsaw',
    region: 'Mazovia (Mazowieckie)',
    authority: 'Mazovian Voivodeship Office (Mazowiecki Urząd Wojewódzki)',
    route: '/services/immigration/trc-warsaw',
    address: 'Al. Jerozolimskie 109, 02-011 Warszawa, Poland',
    street: 'Al. Jerozolimskie 109',
    postal: '02-011',
    locality: 'Warszawa',
    title: 'TRC Assistance in Warsaw | Karta Pobytu Help',
    description: 'Get assistance with your Polish temporary residence permit in Warsaw and Mazovia. Foreigners.pl offers appointment-based meetings and remote support for new and pending TRC files.',
    intro: 'Applying for a residence permit while living in Warsaw or the surrounding region? Meet our team by arrangement at Al. Jerozolimskie 109, or start remotely. We help you understand which documents and next steps fit your circumstances.',
    localHeading: 'Navigating the Warsaw residence permit process.',
    localText: 'For applicants residing in Mazovia, the competent authority is generally the Mazovian Voivodeship Office. Its regional foreigner department provides specific contact and case-status channels. New ordinary residence applications are submitted via MOS. If you already have a Warsaw case reference, start by gathering the last communication and checking the relevant status channel. Follow the official summons and do not confuse our appointment location with the government office.',
    resources: [
      { title: 'Mazovian office: new MOS submission process', text: 'The regional authority’s announcement about the electronic residence application system.', href: 'https://www.gov.pl/web/uw-mazowiecki/system-mos-elektroniczne-skladanie-wnioskow-o-pobyt-w-polsce' },
      { title: 'Mazovian office: check case status', text: 'Information about the regional Migrant Contact Center and case-number status checks.', href: 'https://www.gov.pl/web/uw-mazowiecki/jak-sprawdzic-status-sprawy' },
      { title: 'Mazovian foreigner department', text: 'Official contact details and department information. Follow your individual letter for the actual appointment location.', href: 'https://www.gov.pl/web/uw-mazowiecki/wydzial-spraw-cudzoziemcow' },
    ],
    questions: [
      { q: 'I have applied in Warsaw but have not received an update. What should I do?', a: 'Gather the case reference, proof of submission and most recent correspondence. Use the regional case-status service where relevant. We can review the file and discuss possible next steps, without guaranteeing quicker processing.' },
      { q: 'Can I meet Foreigners.pl in Warsaw?', a: 'Yes, by confirmed appointment only at Al. Jerozolimskie 109. Contact us first; do not visit without an arranged meeting.' },
      { q: 'I moved to Warsaw after applying in another voivodeship. Can you help?', a: 'We can assess your change of residence, correspondence and case history and explain whether the authority needs to be notified or additional steps are appropriate. Do not assume that moving automatically transfers your case.' },
    ],
    other: { city: 'Katowice', route: '/services/immigration/trc-katowice' },
  },
};

export type Location = (typeof locations)[keyof typeof locations];

export function localMetadata(location: Location): Metadata {
  return {
    title: location.title + ' | Foreigners.pl',
    description: location.description,
    alternates: { canonical: location.route },
    openGraph: { title: location.title, description: location.description, url: root + location.route, type: 'website', siteName: 'Foreigners.pl', images: ['/branding/logo.png'] },
  };
}
