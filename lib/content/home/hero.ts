// Hero Section Content
import { CLIENT_COUNT } from '../shared/client-stats';

export const heroContent = {
  title: {
    line1: 'Your trusted',
    line2: 'Partner in Poland',
  },
  description: 'Residence cards (Karta Pobytu), visas and legal assistance in Poland. Initial WhatsApp enquiries are free. Legal consultations are paid, with the fee and scope agreed before booking. Responses depend on availability.',
  buttons: {
    primary: 'Free initial enquiry',
    secondary: 'Our Services',
  },
  socialProof: {
    count: CLIENT_COUNT.toLocaleString('en-US'),
    text: 'clients trusted us',
  },
} as const;
