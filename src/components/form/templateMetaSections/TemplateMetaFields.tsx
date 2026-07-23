import { Stack, TextField, Typography } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';
import type { SiteConfig } from '@/types/siteConfig';

interface TemplateMetaFieldDef {
  key: string;
  label: string;
  placeholder?: string;
}

const BUSINESS_CARD_META_FIELDS: TemplateMetaFieldDef[] = [
  { key: 'designationLabel', label: 'Designation Label', placeholder: 'PROPRIETOR' },
  { key: 'aboutLabel', label: 'About Label', placeholder: 'ABOUT' },
  { key: 'followLabel', label: 'Follow Section Label', placeholder: 'FOLLOW & REVIEW US' },
  { key: 'shareButtonLabel', label: 'Share Button Label', placeholder: 'Share' },
  { key: 'saveContactButtonLabel', label: 'Save Contact Button Label', placeholder: 'Save Contact' },
  { key: 'callButtonLabel', label: 'Call Button Label', placeholder: 'Call Now' },
  { key: 'whatsappButtonLabel', label: 'WhatsApp Button Label', placeholder: 'WhatsApp' },
  { key: 'emailButtonLabel', label: 'Email Button Label', placeholder: 'Mail' },
  { key: 'directionsButtonLabel', label: 'Directions Button Label', placeholder: 'Get Directions' },
  { key: 'websiteButtonLabel', label: 'Website Button Label', placeholder: 'Website' },
  { key: 'profileButtonLabel', label: 'Profile Button Label', placeholder: 'Digital business profile' },
  { key: 'linkedinButtonLabel', label: 'LinkedIn Button Label', placeholder: 'LinkedIn' },
  { key: 'profileUrl', label: 'Profile Button URL' },
  { key: 'websiteUrl', label: 'Website Button URL' },
  { key: 'linkedinUrl', label: 'LinkedIn URL' },
];

const MINI_SITE_META_FIELDS: TemplateMetaFieldDef[] = [
  { key: 'aboutSectionTitle', label: 'About Section Title', placeholder: 'About Us' },
  { key: 'servicesSectionTitle', label: 'Services Section Title', placeholder: 'Our Digital Solution' },
  { key: 'gallerySectionTitle', label: 'Gallery Section Title', placeholder: 'Gallery' },
  { key: 'galleryBadgeLabel', label: 'Gallery Badge Label', placeholder: 'PHOTOS' },
  { key: 'paymentSectionBadge', label: 'Payment Badge', placeholder: 'PAYMENT' },
  { key: 'paymentSectionTitle', label: 'Payment Section Title', placeholder: 'Bank Details' },
  { key: 'bankNameLabel', label: 'Bank Name Label', placeholder: 'BANK NAME' },
  { key: 'bankName', label: 'Bank Name', placeholder: 'Bank Of Baroda' },
  { key: 'accountHolderLabel', label: 'Account Holder Label', placeholder: 'ACCOUNT HOLDER' },
  { key: 'accountTypeLabel', label: 'Account Type Label', placeholder: 'ACCOUNT TYPE' },
  { key: 'accountType', label: 'Account Type', placeholder: 'Current Account' },
  { key: 'accountNumberLabel', label: 'Account Number Label', placeholder: 'ACCOUNT NUMBER' },
  { key: 'accountNumber', label: 'Account Number' },
  { key: 'ifscCodeLabel', label: 'IFSC Label', placeholder: 'IFSC CODE' },
  { key: 'ifscCode', label: 'IFSC Code' },
  { key: 'quoteSectionTitle', label: 'Quote Section Title', placeholder: 'Get a Quote' },
  { key: 'quoteSuccessMessage', label: 'Quote Success Message' },
  { key: 'quoteSubmitLabel', label: 'Quote Submit Button Label', placeholder: 'Send Message' },
];

const BUSINESS_CARD_TEMPLATE_IDS = new Set([
  'classic-card',
  'modern-card',
  'creative-card',
  'cyber-card',
  'luxury-card',
  'sunset-card',
  'minimal-card',
  'emerald-card',
]);

const MINI_SITE_TEMPLATE_IDS = new Set([
  'starter-mini',
  'showcase-mini',
  'corporate-mini',
  'creative-mini',
  'luxury-mini',
  'health-mini',
  'fitness-mini',
  'restaurant-mini',
]);

function getFields(
  projectType: SiteConfig['projectType'],
  selectedTemplateId?: string,
): TemplateMetaFieldDef[] {
  if (projectType === 'business-card') {
    if (!selectedTemplateId || BUSINESS_CARD_TEMPLATE_IDS.has(selectedTemplateId)) {
      return BUSINESS_CARD_META_FIELDS;
    }
    return [];
  }
  if (projectType === 'mini-site') {
    if (!selectedTemplateId || MINI_SITE_TEMPLATE_IDS.has(selectedTemplateId)) {
      return MINI_SITE_META_FIELDS;
    }
    return [];
  }
  return [];
}

export function TemplateMetaFields({
  projectType,
  selectedTemplateId,
}: {
  projectType: SiteConfig['projectType'];
  selectedTemplateId?: string;
}) {
  const { register } = useFormContext<SiteFormValues>();
  const fields = getFields(projectType, selectedTemplateId);
  if (fields.length === 0) return null;

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2" color="text.secondary">
        Template-specific content labels
      </Typography>
      {fields.map((field) => (
        <TextField
          key={field.key}
          label={field.label}
          placeholder={field.placeholder}
          {...register(`templateMeta.${field.key}`)}
          fullWidth
        />
      ))}
    </Stack>
  );
}
