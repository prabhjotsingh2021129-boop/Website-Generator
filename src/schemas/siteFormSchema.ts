import { z } from 'zod';
import { BUSINESS_TYPE_IDS } from '@/config/businessTypes';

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
  facebook: z.string().url().optional().or(z.literal('')),
  instagram: z.string().url().optional().or(z.literal('')),
  youtube: z.string().url().optional().or(z.literal('')),
});

export const siteFormSchema = z.object({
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
  mapEmbedUrl: z.string().optional(),
  googleMapsLink: z.string().url().optional().or(z.literal('')),
  timings: z.array(timingSchema).min(1, 'Add at least one timing row'),
  about: z.string().min(10, 'About text should be at least 10 characters'),
  services: z.array(serviceSchema).min(1, 'Add at least one service'),
  features: z.array(z.string()).optional(),
  social: socialSchema,
  logoUrl: z.string().optional(),
  heroImageUrl: z.string().optional(),
  galleryImages: z.array(z.string()).optional(),
  primaryColor: z.string().optional(),
  secondaryColor: z.string().optional(),
  showPrabhjotCredit: z.boolean().default(true),
  templateMeta: z.record(z.unknown()).optional(),
});

export type SiteFormValues = z.infer<typeof siteFormSchema>;
