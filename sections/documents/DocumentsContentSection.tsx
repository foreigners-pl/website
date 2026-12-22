import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';

const resources = [
  {
    "id": "residence-permits",
    "title": "Residence permits (MOS)",
    "description": "Use the official MOS system and select the procedure that matches your purpose of stay.",
    "links": [
      [
        "Official MOS portal (English)",
        "https://mos.cudzoziemcy.gov.pl/en/"
      ],
      [
        "How to apply and check exceptions",
        "https://mos.cudzoziemcy.gov.pl/en/how-to-get-started/"
      ],
      [
        "Office for Foreigners: MOS procedure",
        "https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system"
      ],
      [
        "Official permit types and purposes of stay",
        "https://mos.cudzoziemcy.gov.pl/en/main-objectives-of-the-stay/"
      ],
      [
        "Temporary residence and work: official documents",
        "https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/documents/"
      ],
      [
        "Foreigners.pl work-based TRC checklist",
        "/services/immigration/trc-work-checklist"
      ]
    ]
  },
  {
    "id": "supporting-documents",
    "title": "Other applications and supporting documents",
    "description": "Use the current form for your specific procedure and follow the responsible office's instructions. Provincial forms may differ, and not all applications are submitted through MOS.",
    "links": [
      [
        "Official provincial forms and supporting templates (Lublin)",
        "https://cudzoziemcy.lublin.uw.gov.pl/pl/wnioski"
      ],
      [
        "Official provincial forms (Dolnośląskie)",
        "https://www.gov.pl/web/dolnoslaski-uw/karty-uslug-legalizacja-pobytu-obywateli-panstw-trzecich-na-terytorium-polski"
      ],
      [
        "Residence card for a family member of an EU citizen",
        "https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/i-hold-the-citizenship-of-the-eu-no-li-is-ch-and-their-family-members/temporary-stay-90-days/residence-card-of-a-family-member-of-an-eu-citizen/"
      ],
      [
        "Residence card documents and procedures",
        "https://mos.cudzoziemcy.gov.pl/en/categories-information/documents/documents-info-basic/general-information/"
      ],
      [
        "Registered invitations",
        "https://mos.cudzoziemcy.gov.pl/en/categories-information/invitations2/"
      ],
      [
        "MOS questions and answers",
        "https://www.gov.pl/web/udsc-en/mos-QA"
      ]
    ]
  },
  {
    "id": "work-permits",
    "title": "Work permits for employers",
    "description": "A standalone work permit is a separate employment procedure, not a MOS residence application.",
    "links": [
      [
        "Official work permit procedures",
        "https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/"
      ],
      [
        "Employer application portal",
        "https://www.praca.gov.pl/"
      ]
    ]
  },
  {
    "id": "business-registration",
    "title": "Business registration",
    "description": "Check whether your residence status permits registration, then use the appropriate official CEIDG or KRS procedure.",
    "links": [
      [
        "Company registration in Poland (English)",
        "https://biznes.gov.pl/en/firma/doing-business-in-poland/company-registration-in-poland"
      ],
      [
        "Business eligibility for foreign nationals",
        "https://biznes.gov.pl/en/portal/004055"
      ],
      [
        "Current CEIDG-1 forms",
        "https://biznes.gov.pl/pl/portal/03155"
      ],
      [
        "National Court Register (KRS) portal",
        "https://prs.ms.gov.pl/krs"
      ]
    ]
  }
];

export default function DocumentsContentSection() {
  return (
    <Section className="pt-4 pb-16 bg-[#f7f7f7]">
      <Container>
        <div id="current-immigration-resources" className="max-w-4xl mx-auto scroll-mt-24">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Important: current MOS procedure</h2>
            <p className="text-gray-700 mb-3">Since 27 April 2026, new temporary residence, permanent residence and EU long-term resident permit applications are generally submitted electronically through the official MOS portal. Specific exceptions include certain intra-corporate transfer or mobility procedures and family applications made on behalf of a foreigner who is outside Poland.</p>
            <p className="text-gray-700">Do not use an old paper application instead of MOS. For an ordinary residence-and-work application, Annex 1 is completed and signed electronically by the employer through MOS. Follow any later instructions from your responsible voivodeship office.</p>
          </div>

          {resources.map((group) => (
            <div key={group.id} id={group.id} className="mb-10 scroll-mt-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{group.title}</h2>
              <p className="text-gray-600 mb-4">{group.description}</p>
              <ul className="space-y-2">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href} {...(href.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-primary hover:underline break-words">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="text-sm text-gray-600 border-t border-gray-200 pt-5">Last reviewed December 2026. Requirements depend on the application type and responsible office. Always use the current official instructions for your specific procedure.</p>
        </div>
      </Container>
    </Section>
  );
}
