import { z } from 'zod';
import { BUSINESS_TYPE_IDS } from '@/config/businessTypes';
import { isDangerousUrl } from '@/utils/safeUrl';
import type { SiteConfig } from '@/types/siteConfig';

const HAS_SCHEME = /^[a-z][a-z0-9+.-]*:/i;

/**
 * A link field the builder accepts.
 *
 * Rejects only script-bearing schemes — `.url()` alone would let `javascript:` through,
 * since `new URL()` parses it happily. A bare host like `instagram.com/acme` gains an
 * https:// prefix rather than failing, so projects saved before this validation existed
 * stay editable. Rendering decides separately what is safe to put in an href or iframe.
 */
const safeLinkSchema = z
  .string()
  .transform((value) => value.trim())
  .transform((value) =>
    value === '' || HAS_SCHEME.test(value) || value.startsWith('//')
      ? value
      : `https://${value}`,
  )
  .refine(
    (value) => !isDangerousUrl(value),
    'This link type is not allowed. Use an http:// or https:// address.',
  );

const timingSchema = z.object({
  day: z.string().min(1),
  open: z.string(),
  close: z.string(),
  closed: z.boolean().optional(),
});

const serviceSchema = z.object({
  title: z.string().min(1, 'Service title required'),
  description: z.string().optional(),
  price: z.string().optional(),
  image: z.string().optional(),
});

const socialSchema = z.object({
  facebook: safeLinkSchema.optional(),
  instagram: safeLinkSchema.optional(),
  youtube: safeLinkSchema.optional(),
});

const baseSchema = z.object({
  projectType: z.enum(['business-card', 'mini-site', 'website']).optional(),
  businessType: z.enum(BUSINESS_TYPE_IDS as [string, ...string[]]),
  businessName: z.string().min(2, 'Business name is required'),
  ownerName: z.string().min(2, 'Owner name is required'),
  tagline: z.string().optional(),
  phone: z.string().min(8, 'Valid phone required'),
  whatsapp: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().optional(),
  pincode: z.string().optional(),
  mapEmbedUrl: safeLinkSchema.optional(),
  googleMapsLink: safeLinkSchema.optional(),
  about: z.string().min(10, 'About text should be at least 10 characters'),
  social: socialSchema,
  logoUrl: z.string().optional(),
  heroImageUrl: z.string().optional(),
  galleryImages: z.array(z.string()).optional(),
  primaryColor: z.string().optional(),
  secondaryColor: z.string().optional(),
  showPrabhjotCredit: z.boolean().default(true),
  templateMeta: z.record(z.unknown()).optional(),
});

const websiteFormSchema = baseSchema.extend({
  timings: z.array(timingSchema).min(1, 'Add at least one timing row'),
  services: z.array(serviceSchema).min(1, 'Add at least one service'),
  features: z.array(z.string()).optional(),
});

const businessCardFormSchema = baseSchema.extend({
  timings: z.array(timingSchema).optional().default([]),
  services: z.array(serviceSchema).optional().default([]),
  features: z.array(z.string()).optional(),
});

const miniSiteFormSchema = baseSchema.extend({
  timings: z.array(timingSchema).optional().default([]),
  services: z.array(serviceSchema).min(1, 'Add at least one service'),
  features: z.array(z.string()).optional(),
});

export function getSiteFormSchema(projectType: SiteConfig['projectType']) {
  if (projectType === 'business-card') return businessCardFormSchema;
  if (projectType === 'mini-site') return miniSiteFormSchema;
  return websiteFormSchema;
}

export type SiteFormValues = z.infer<typeof websiteFormSchema> &
  z.infer<typeof businessCardFormSchema> &
  z.infer<typeof miniSiteFormSchema>;
