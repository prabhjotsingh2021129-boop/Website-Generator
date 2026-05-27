import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';

const defaultTimings = [
  { day: 'Monday - Saturday', open: '9:00 AM', close: '9:00 PM' },
  { day: 'Sunday', open: '10:00 AM', close: '6:00 PM' },
];

const base = (type: BusinessTypeId, overrides: Partial<SiteConfig>): SiteConfig => ({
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
  googleMapsLink: 'https://maps.google.com',
  timings: defaultTimings,
  about:
    'We have been serving our community with dedication and care. Visit us for professional service and friendly staff.',
  services: [
    { title: 'Service One', description: 'Professional service', price: '₹499' },
    { title: 'Service Two', description: 'Popular choice', price: '₹799' },
    { title: 'Service Three', description: 'Premium option', price: '₹1299' },
  ],
  features: ['Trusted locally', 'Experienced team', 'Fair pricing'],
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
  },
  primaryColor: '#1565c0',
  secondaryColor: '#ff6f00',
  showPrabhjotCredit: true,
  galleryImages: [],
  ...overrides,
});

export const SAMPLE_DATA: Record<BusinessTypeId, SiteConfig> = {
  chemist: base('chemist', {
    businessName: 'City Care Chemist',
    ownerName: 'Rajesh Kumar',
    tagline: 'Your neighbourhood pharmacy — medicines & wellness',
    primaryColor: '#2e7d32',
    secondaryColor: '#00897b',
    about:
      'City Care Chemist stocks genuine medicines, OTC products, and wellness essentials. Free home delivery within 5 km. Licensed pharmacist on duty.',
    services: [
      { title: 'Prescription Medicines', description: 'All branded & generic', price: 'MRP' },
      { title: 'OTC & Wellness', description: 'Vitamins, skincare, baby care' },
      { title: 'Home Delivery', description: 'Within 5 km — same day', price: 'Free' },
      { title: 'Health Checkups', description: 'BP, sugar screening' },
    ],
    features: ['Licensed store', 'Genuine medicines', 'Free delivery'],
    templateMeta: {
      deliveryAvailable: true,
      prescriptionRequired: true,
    },
  }),
  salon: base('salon', {
    businessName: 'StyleHub Unisex Salon',
    ownerName: 'Aman Singh',
    tagline: 'Look sharp. Feel confident.',
    primaryColor: '#6a1b9a',
    secondaryColor: '#ec407a',
    about: 'Expert stylists for cuts, colour, grooming, and spa treatments for men and women.',
    services: [
      { title: 'Haircut & Styling', price: '₹299+' },
      { title: 'Hair Colour', price: '₹1499+' },
      { title: 'Beard Grooming', price: '₹199' },
      { title: 'Head Massage', price: '₹399' },
    ],
  }),
  doctor: base('doctor', {
    businessName: 'Dr. Priya Sharma Clinic',
    ownerName: 'Dr. Priya Sharma',
    tagline: 'Compassionate care for your family',
    primaryColor: '#0d47a1',
    secondaryColor: '#26a69a',
    about: 'MBBS, MD — 15+ years experience in general medicine, diabetes, and hypertension management.',
    services: [
      { title: 'General Consultation', price: '₹500' },
      { title: 'Follow-up Visit', price: '₹300' },
      { title: 'Health Checkup', price: '₹1200' },
    ],
    templateMeta: {
      qualifications: 'MBBS, MD (Medicine)',
      registrationNumber: 'PUN-12345',
      consultationFee: '₹500',
    },
  }),
  dentist: base('dentist', {
    businessName: 'SmileCare Dental Clinic',
    ownerName: 'Dr. Vikram Mehta',
    tagline: 'Healthy smiles for life',
    primaryColor: '#0277bd',
    secondaryColor: '#00acc1',
    about: 'Full-service dental clinic with modern equipment and painless treatment options.',
    services: [
      { title: 'Dental Cleaning', price: '₹800' },
      { title: 'Root Canal', price: 'From ₹4500' },
      { title: 'Braces Consultation', price: 'Free' },
      { title: 'Emergency Care', description: '24/7 phone support' },
    ],
    templateMeta: {
      qualifications: 'BDS, MDS',
      registrationNumber: 'DEN-9876',
      emergencyPhone: '+91 98765 43211',
    },
  }),
  laboratory: base('laboratory', {
    businessName: 'AccuTest Diagnostics',
    ownerName: 'Suresh Patel',
    tagline: 'Accurate reports. Fast turnaround.',
    primaryColor: '#4527a0',
    secondaryColor: '#7e57c2',
    about: 'NABL-guided lab offering blood tests, imaging referrals, and home sample collection.',
    services: [
      { title: 'Full Body Checkup', price: '₹1999' },
      { title: 'Diabetes Panel', price: '₹599' },
      { title: 'Thyroid Profile', price: '₹749' },
    ],
    templateMeta: {
      homeCollection: true,
      testPackages: [
        { name: 'Basic Health', price: '₹999', fastingRequired: true },
        { name: 'Senior Citizen', price: '₹2499', fastingRequired: true },
        { name: 'Women Wellness', price: '₹1799', fastingRequired: false },
      ],
    },
  }),
  departmental_store: base('departmental_store', {
    businessName: 'SuperMart Departmental',
    ownerName: 'Gurpreet Kaur',
    tagline: 'Everything under one roof',
    primaryColor: '#c62828',
    secondaryColor: '#f9a825',
    about: 'Groceries, household, personal care, and snacks — wholesale prices for bulk orders.',
    services: [
      { title: 'Groceries & Staples' },
      { title: 'Household Items' },
      { title: 'Personal Care' },
      { title: 'Snacks & Beverages' },
    ],
    templateMeta: {
      categories: ['Groceries', 'Dairy', 'Snacks', 'Cleaning', 'Personal Care'],
      offersText: '10% off on orders above ₹2000 — WhatsApp to order!',
    },
  }),
  shoes_store: base('shoes_store', {
    businessName: 'WalkWell Footwear',
    ownerName: 'Rohit Jain',
    tagline: 'Step into comfort & style',
    primaryColor: '#37474f',
    secondaryColor: '#ff7043',
    about: 'Men, women, and kids footwear from top brands. Size exchange within 7 days.',
    services: [
      { title: 'Men Formal' },
      { title: 'Sports & Running' },
      { title: 'Kids School Shoes' },
      { title: 'Sandals & Casual' },
    ],
    templateMeta: {
      collections: [
        { name: 'Sports', image: '' },
        { name: 'Formal', image: '' },
        { name: 'Casual', image: '' },
      ],
      sizeGuideNote: 'Measure foot length in cm; add 0.5 cm for comfort.',
    },
  }),
  beauty_salon: base('beauty_salon', {
    businessName: 'Glow Studio Beauty Salon',
    ownerName: 'Neha Arora',
    tagline: 'Bridal & beauty specialists',
    primaryColor: '#ad1457',
    secondaryColor: '#f48fb1',
    about: 'Premium beauty salon for bridal makeup, skincare, hair spa, and party looks.',
    services: [
      { title: 'Bridal Makeup', price: '₹15000+' },
      { title: 'Facial & Cleanup', price: '₹999' },
      { title: 'Hair Spa', price: '₹1299' },
      { title: 'Threading & Waxing', price: 'From ₹99' },
    ],
    templateMeta: {
      packages: [
        { name: 'Bridal Complete', price: '₹35000', includes: ['Makeup', 'Hair', 'Draping', 'Trial'] },
        { name: 'Party Glam', price: '₹4999', includes: ['Makeup', 'Hair styling'] },
      ],
    },
  }),
  appliances_store: base('appliances_store', {
    businessName: 'HomeTech Appliances',
    ownerName: 'Anil Verma',
    tagline: 'Best brands. Best prices. EMI available.',
    primaryColor: '#1565c0',
    secondaryColor: '#ffc107',
    about: 'Authorized dealer for TVs, refrigerators, ACs, washing machines with installation support.',
    services: [
      { title: 'LED TVs' },
      { title: 'Refrigerators' },
      { title: 'Air Conditioners' },
      { title: 'Washing Machines' },
    ],
    templateMeta: {
      brands: ['Samsung', 'LG', 'Whirlpool', 'Godrej', 'Voltas'],
      emiAvailable: true,
      serviceCenterPhone: '+91 98765 43212',
    },
  }),
};

export function getSampleConfig(type: BusinessTypeId): SiteConfig {
  return JSON.parse(JSON.stringify(SAMPLE_DATA[type]));
}
