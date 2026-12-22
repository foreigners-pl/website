import Container from '@/components/layout/Container';
import Section from '@/components/layout/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { companiesContent } from '@/lib/content/companies';

const related = [
  { href: '/blog/poland-work-permit-guide-2027', label: '2027 Poland work permit guide' },
  { href: '/services/immigration/trc-work-checklist', label: 'Work-based TRC document checklist' },
  { href: '/services/immigration/trc', label: 'Temporary residence card assistance' },
  { href: '/blog/poland-trc-after-application-2027', label: 'What happens after a TRC application?' },
];

const official = [
  { href: 'https://mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/', label: 'Official MOS work permit guidance' },
  { href: 'https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system', label: 'Office for Foreigners: MOS residence procedures' },
  { href: 'https://biznes.gov.pl/en/portal/004948', label: 'Business.gov.pl: lawful employment in Poland' },
  { href: 'https://www.gov.pl/web/udsc-en/visas', label: 'Office for Foreigners: visas' },
];

export default function CompaniesQASection() {
  return (
    <Section id="employer-faq" className="bg-gray-50">
      <Container>
        <SectionHeading
          title="Employer Immigration FAQs"
          subtitle="Work permits, visas and residence matters for HR teams"
          align="center"
        />
        <div className="max-w-4xl mx-auto space-y-3">
          {companiesContent.faq.map((item) => (
            <details key={item.question} className="group rounded-xl border border-gray-200 bg-white px-5 py-4 md:px-6 shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold text-gray-900 list-none focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="text-xl text-primary group-open:rotate-45 motion-safe:transition-transform">+</span>
              </summary>
              <p className="pt-3 text-gray-600 leading-relaxed">{item.answer}</p>
            </details>
          ))}
          <div className="grid gap-5 pt-8 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Related Foreigners.pl guides</h3>
              <ul className="space-y-2 text-sm">
                {related.map(link => <li key={link.href}><a className="font-medium text-primary underline underline-offset-2 hover:no-underline" href={link.href}>{link.label}</a></li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Official information for employers</h3>
              <ul className="space-y-2 text-sm">
                {official.map(link => <li key={link.href}><a className="font-medium text-primary underline underline-offset-2 hover:no-underline" href={link.href}>{link.label}</a></li>)}
              </ul>
              <p className="mt-4 text-xs text-gray-500">Information checked December 2026. Individual requirements depend on the employee’s circumstances.</p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
