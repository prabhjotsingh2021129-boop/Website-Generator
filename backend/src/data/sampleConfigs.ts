import type { WhatsappBusinessTypeId } from './businessTypes.js';

export type SiteConfigPayload = Record<string, unknown>;

const defaultTimings = [
  { day: 'Monday - Saturday', open: '9:00 AM', close: '9:00 PM' },
  { day: 'Sunday', open: '10:00 AM', close: '6:00 PM' },
];

function base(type: string, overrides: SiteConfigPayload): SiteConfigPayload {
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

const SAMPLES: Partial<Record<WhatsappBusinessTypeId, SiteConfigPayload>> = {
  'business-card': base('salon', {
    projectType: 'business-card',
    templateMeta: { selectedTemplateId: 'classic-card' },
    businessName: 'Aarav Mehta',
    ownerName: 'Aarav Mehta',
    tagline: 'Growth Consultant',
    about: 'Helping local businesses scale through digital strategy.',
  }),
  'mini-site': base('salon', {
    projectType: 'mini-site',
    templateMeta: { selectedTemplateId: 'starter-mini' },
    businessName: 'Urban Bloom Studio',
    primaryColor: '#6a1b9a',
    secondaryColor: '#ec407a',
    about: 'Modern salon services, trusted by our neighborhood.',
  }),
  website: base('salon', {
    projectType: 'website',
    templateMeta: {},
    businessName: 'StyleHub Salon',
    primaryColor: '#6a1b9a',
    secondaryColor: '#ec407a',
    about: 'Expert stylists for cuts, colour, and grooming.',
  }),
  chemist: base('chemist', {
    businessName: 'City Care Chemist',
    primaryColor: '#2e7d32',
    secondaryColor: '#00897b',
    about: 'Your neighbourhood pharmacy — genuine medicines and wellness products.',
  }),
};

export function getSampleConfig(type: WhatsappBusinessTypeId): SiteConfigPayload {
  return structuredClone(SAMPLES[type] ?? base(type, {}));
}

export type WhatsappAnswers = {
  projectType?: WhatsappBusinessTypeId;
  businessType?: WhatsappBusinessTypeId;
  templateId?: string;
  businessName?: string;
  ownerName?: string;
  phone?: string;
  city?: string;
  address?: string;
};

export function buildConfigFromAnswers(answers: WhatsappAnswers): SiteConfigPayload | null {
  const type = answers.projectType ?? answers.businessType;
  if (!type || !answers.businessName || !answers.ownerName) return null;
  const config = getSampleConfig(type);
  const defaultBusinessType =
    type === 'business-card' || type === 'mini-site' || type === 'website'
      ? String(config.businessType ?? 'salon')
      : type;
  config.projectType = answers.projectType ?? 'website';
  config.businessType = answers.businessType ?? defaultBusinessType;
  if (answers.templateId) {
    config.templateMeta = { ...(config.templateMeta as Record<string, unknown> | undefined), selectedTemplateId: answers.templateId };
  }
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
