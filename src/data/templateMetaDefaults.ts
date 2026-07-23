import type { SiteConfig } from '@/types/siteConfig';

const BUSINESS_CARD_DEFAULTS: Record<string, string> = {
  designationLabel: 'PROPRIETOR',
  aboutLabel: 'ABOUT',
  followLabel: 'FOLLOW & REVIEW US',
  shareButtonLabel: 'Share',
  saveContactButtonLabel: 'Save Contact',
  callButtonLabel: 'Call Now',
  whatsappButtonLabel: 'WhatsApp',
  emailButtonLabel: 'Mail',
  directionsButtonLabel: 'Get Directions',
  profileButtonLabel: 'Digital business profile',
  websiteButtonLabel: 'Website',
  linkedinButtonLabel: 'LinkedIn',
  profileUrl: '',
  websiteUrl: '',
  linkedinUrl: '',
};

const MINI_SITE_DEFAULTS: Record<string, string> = {
  aboutSectionTitle: 'About Us',
  servicesSectionTitle: 'Our Digital Solution',
  gallerySectionTitle: 'Gallery',
  galleryBadgeLabel: 'PHOTOS',
  paymentSectionBadge: 'PAYMENT',
  paymentSectionTitle: 'Bank Details',
  bankNameLabel: 'BANK NAME',
  bankName: 'Bank Of Baroda',
  accountHolderLabel: 'ACCOUNT HOLDER',
  accountTypeLabel: 'ACCOUNT TYPE',
  accountType: 'Current Account',
  accountNumberLabel: 'ACCOUNT NUMBER',
  accountNumber: '78450200002946',
  ifscCodeLabel: 'IFSC CODE',
  ifscCode: 'BARB0VJMLUD',
  quoteSectionTitle: 'Get a Quote',
  quoteSuccessMessage: 'Thank you! Your message has been sent successfully. We will get back to you shortly.',
  quoteSubmitLabel: 'Send Message',
};

export function getTemplateMetaDefaults(projectType: SiteConfig['projectType']) {
  if (projectType === 'business-card') return BUSINESS_CARD_DEFAULTS;
  if (projectType === 'mini-site') return MINI_SITE_DEFAULTS;
  return {};
}
