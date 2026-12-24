// Services Section Content
import { SERVICE_CATEGORY_LABELS } from '../shared/service-categories';

export const servicesContent = {
  sectionDescription: 'Help with every part of life in Poland, from A to Z.',
  items: [
    {
      title: SERVICE_CATEGORY_LABELS.immigration,
      subtitle: 'Make Poland your home - legally and smoothly',
      description: 'Complete assistance with TRC/PRC, visa applications, and citizenship processes. We handle all documentation and liaise with authorities on your behalf.',
      link: '/services/immigration',
    },
    {
      title: SERVICE_CATEGORY_LABELS.driving,
      subtitle: 'Get on the road with confidence',
      description: 'Help with Polish driving license exchange, international driving permits, and understanding local traffic regulations. Drive legally and safely in Poland.',
      link: '/services/driving',
    },
    {
      title: SERVICE_CATEGORY_LABELS.language,
      subtitle: 'Accurate communication when it matters',
      description: 'Sworn translations for official documents, remote language assistance and court interpretation. Communicate clearly with Polish offices and institutions.',
      link: '/services/language',
    },
    {
      title: SERVICE_CATEGORY_LABELS.business,
      subtitle: 'Start and grow your business in Poland',
      description: 'Company registration, tax setup, accounting services, and business consulting. We guide you through Polish business regulations and help you succeed.',
      link: '/services/business',
    },
    {
      title: SERVICE_CATEGORY_LABELS.studies,
      subtitle: 'Navigate your educational journey',
      description: 'University admissions, student visa applications, and academic guidance. Get accepted to Polish universities and manage all documentation seamlessly for your studies.',
      link: '/services/studies',
    },
    {
      title: 'Corporate & HR',
      subtitle: 'Hire and support international talent',
      description: 'Employer immigration support for work permits, employment-related visas, employee residence cards, and HR document checks. Request a company quote for your team.',
      link: '/companies',
    },
  ],
} as const;
