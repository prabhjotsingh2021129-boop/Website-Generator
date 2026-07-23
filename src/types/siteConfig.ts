export type BusinessTypeId =
  | 'salon'
  | 'doctor'
  | 'dentist'
  | 'chemist'
  | 'laboratory'
  | 'departmental_store'
  | 'shoes_store'
  | 'beauty_salon'
  | 'appliances_store';

export interface TimingEntry {
  day: string;
  open: string;
  close: string;
  closed?: boolean;
}

export interface ServiceItem {
  title: string;
  description?: string;
  price?: string;
  image?: string;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  youtube?: string;
}

export interface SiteConfig {
  projectType?: 'business-card' | 'mini-site' | 'website';
  businessType: BusinessTypeId;
  businessName: string;
  ownerName: string;
  tagline?: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  address: string;
  city: string;
  state?: string;
  pincode?: string;
  mapEmbedUrl?: string;
  googleMapsLink?: string;
  timings: TimingEntry[];
  about: string;
  services: ServiceItem[];
  features?: string[];
  social: SocialLinks;
  logoUrl?: string;
  heroImageUrl?: string;
  galleryImages?: string[];
  primaryColor?: string;
  secondaryColor?: string;
  showPrabhjotCredit?: boolean;
  templateMeta?: Record<string, unknown>;
}

export interface UploadedAsset {
  field: string;
  file: File;
  previewUrl: string;
}
