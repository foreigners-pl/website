// Hero Section Content
import { CLIENT_COUNT } from '../shared/client-stats';

export const heroContent = {
  title: {
    line1: 'Your trusted',
    line2: 'Partner in Poland',
  },
  subtitle: 'Work with professionals',
  description: 'Professional assistance for foreigners in Poland. Work permits, residence cards, and legal advice from certified experts. Initial WhatsApp enquiries are free. Legal consultations are paid, with the fee and scope agreed before booking. Responses depend on availability.',
  buttons: {
    primary: 'Free initial enquiry',
    secondary: 'Our Services',
  },
  socialProof: {
    count: CLIENT_COUNT.toLocaleString('en-US'),
    text: 'clients trusted us',
  },
} as const;
