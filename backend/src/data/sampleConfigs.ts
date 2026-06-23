import type { WhatsappBusinessTypeId } from './businessTypes.js';

export type SiteConfigPayload = Record<string, unknown>;

const defaultTimings = [
  { day: 'Monday - Saturday', open: '9:00 AM', close: '9:00 PM' },
  { day: 'Sunday', open: '10:00 AM', close: '6:00 PM' },
];

function base(type: WhatsappBusinessTypeId, overrides: SiteConfigPayload): SiteConfigPayload {
  return {
    businessType: type,
    businessName: 'Sample Business',
    ownerName: 'Sample Owner',
    tagline: 'Quality service you can trust',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    email: 'contact@samplebusiness.in',
    address: '123 Main Market Road',
    city: 'Ludhiana',
    state: 'Punjab',
    pincode: '141001',
    timings: defaultTimings,
    about:
      'We have been serving our community with dedication and care. Visit us for professional service and friendly staff.',
    services: [
      { title: 'Service One', description: 'Professional service', price: '₹499' },
      { title: 'Service Two', description: 'Popular choice', price: '₹799' },
    ],
    features: ['Trusted locally', 'Experienced team', 'Fair pricing'],
    social: {},
    primaryColor: '#4f46e5',
    secondaryColor: '#ec4899',
    showPrabhjotCredit: true,
    galleryImages: [],
    ...overrides,
  };
}

const SAMPLES: Record<WhatsappBusinessTypeId, SiteConfigPayload> = {
  chemist: base('chemist', {
    businessName: 'City Care Chemist',
    primaryColor: '#2e7d32',
    secondaryColor: '#00897b',
    about: 'Your neighbourhood pharmacy — genuine medicines and wellness products.',
  }),
  salon: base('salon', {
    businessName: 'StyleHub Salon',
    primaryColor: '#6a1b9a',
    secondaryColor: '#ec407a',
    about: 'Expert stylists for cuts, colour, and grooming.',
  }),
  doctor: base('doctor', {
    businessName: 'Family Health Clinic',
    primaryColor: '#0d47a1',
    secondaryColor: '#00838f',
    about: 'Compassionate primary care for your whole family.',
  }),
  dentist: base('dentist', {
    businessName: 'SmileCare Dental',
    primaryColor: '#00695c',
    secondaryColor: '#26a69a',
    about: 'Modern dental care with a gentle touch.',
  }),
  laboratory: base('laboratory', {
    businessName: 'AccuTest Diagnostics',
    primaryColor: '#1565c0',
    secondaryColor: '#00acc1',
    about: 'Accurate lab reports with quick turnaround.',
  }),
  departmental_store: base('departmental_store', {
    businessName: 'SuperMart',
    primaryColor: '#e65100',
    secondaryColor: '#f57c00',
    about: 'Daily essentials and fresh produce at fair prices.',
  }),
  shoes_store: base('shoes_store', {
    businessName: 'WalkWell Footwear',
    primaryColor: '#37474f',
    secondaryColor: '#ff5722',
    about: 'Quality footwear for every occasion.',
  }),
  beauty_salon: base('beauty_salon', {
    businessName: 'Glow Studio',
    primaryColor: '#ad1457',
    secondaryColor: '#f06292',
    about: 'Premium beauty and wellness treatments.',
  }),
  appliances_store: base('appliances_store', {
    businessName: 'HomeTech Appliances',
    primaryColor: '#283593',
    secondaryColor: '#5c6bc0',
    about: 'Trusted appliances with expert service support.',
  }),
};

export function getSampleConfig(type: WhatsappBusinessTypeId): SiteConfigPayload {
  return structuredClone(SAMPLES[type]);
}

export type WhatsappAnswers = {
  businessType?: WhatsappBusinessTypeId;
  businessName?: string;
  ownerName?: string;
  phone?: string;
  city?: string;
  address?: string;
};

export function buildConfigFromAnswers(answers: WhatsappAnswers): SiteConfigPayload | null {
  if (!answers.businessType || !answers.businessName || !answers.ownerName) return null;
  const config = getSampleConfig(answers.businessType);
  config.businessName = answers.businessName.trim();
  config.ownerName = answers.ownerName.trim();
  if (answers.phone) {
    config.phone = answers.phone.trim();
    config.whatsapp = answers.phone.trim();
  }
  if (answers.city) config.city = answers.city.trim();
  if (answers.address) config.address = answers.address.trim();
  config.about = `${answers.businessName} — ${String(config.about)}`;
  return config;
}
