// Hero Section Content
import { CLIENT_COUNT } from '../shared/client-stats';

export const heroContent = {
  title: {
    line1: 'Your trusted',
    line2: 'Partner in Poland',
  },
  description: 'Your one-stop shop for residence cards (Karta Pobytu), visas and legal assistance in Poland.',
  buttons: {
    primary: 'Free initial enquiry',
    secondary: 'Our Services',
  },
  socialProof: {
    count: CLIENT_COUNT.toLocaleString('en-US'),
    text: 'clients trusted us',
  },
} as const;
