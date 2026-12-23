import Section from '@/components/layout/Section';
import Container from '@/components/layout/Container';
import { HomeReveal } from '@/components/ui/animated/HomeReveal';
import { theme } from '@/lib/theme';
import PartnerLogo from '@/components/ui/PartnerLogo';

const partners = [
  {
    name: 'Welcome Home',
    logo: '/PartnersLogos/welcome-home.png',
    url: 'https://wellcome-home.com/'
  },
  {
    name: 'CREATE',
    logo: '/PartnersLogos/create.jpg',
    url: 'https://alejejerozolimskie109.pl/'
  },
  {
    name: 'Easy Learning Complex Cien',
    logo: '/PartnersLogos/easy-learning.png',
    url: 'https://easylekcje.pl/en/about-us-english/'
  },
  {
    name: 'KTW Internationals',
    logo: '/PartnersLogos/ktw-internationals.png',
    url: 'https://www.katowiceinternationals.org/'
  }
];

export default function PartnersSection() {
  return (
    <Section id="partners" className="bg-[#f7f7f7]">
      <Container>
        <HomeReveal>
          <div className="text-left mb-12">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Our Partners</p>
            <h2 className={`font-display text-section-title font-semibold text-gray-900 mb-4`}>
              Partnered with <span className="text-primary italic">Trusted</span> Organizations
            </h2>
            <p className={`text-body-large text-gray-600 max-w-2xl`}>
              We are proud to partner with industry leaders who share our commitment to excellence
            </p>
          </div>
        </HomeReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center">
          {partners.map((partner, index) => (
            <HomeReveal key={partner.name} order={index % 4}>
              <PartnerLogo
                name={partner.name}
                logo={partner.logo}
                url={partner.url}
              />
            </HomeReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
