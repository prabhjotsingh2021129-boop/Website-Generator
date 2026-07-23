import type { BusinessTypeId } from '@/types/siteConfig';
import type { ProjectType } from '@/types/project';

export interface ProjectTemplateOption {
  id: string;
  projectType: ProjectType;
  title: string;
  description: string;
  features: string;
  businessType: BusinessTypeId;
}

export const PROJECT_TEMPLATE_OPTIONS: Record<ProjectType, ProjectTemplateOption[]> = {
  'business-card': [
    {
      id: 'classic-card',
      projectType: 'business-card',
      title: 'Classic Card',
      description: 'A clean visiting card layout with profile, contact details, and socials.',
      features: 'Profile, contacts, socials, CTA',
      businessType: 'salon',
    },
    {
      id: 'modern-card',
      projectType: 'business-card',
      title: 'Modern Card',
      description: 'Bold hero card with accent styling and quick action buttons.',
      features: 'Hero card, quick actions, highlights',
      businessType: 'doctor',
    },
    {
      id: 'minimal-card',
      projectType: 'business-card',
      title: 'Minimalist Executive',
      description: 'Monochromatic dark gold luxury layout with compact profile and quick action matrix.',
      features: 'Monochrome dark, gold accent, action matrix',
      businessType: 'salon',
    },
    {
      id: 'creative-card',
      projectType: 'business-card',
      title: 'Creative Mesh Card',
      description: 'Vibrant gradient mesh background with glassmorphic profile and neon badges.',
      features: 'Gradient mesh, glassmorphism, neon tags',
      businessType: 'beauty_salon',
    },
    {
      id: 'luxury-card',
      projectType: 'business-card',
      title: 'Luxury Black Gold',
      description: 'Obsidian dark luxury card with 24k gold foil accents, royal badge, and metallic pill matrix.',
      features: 'Obsidian dark, 24k gold, royal badge',
      businessType: 'salon',
    },
    {
      id: 'cyber-card',
      projectType: 'business-card',
      title: 'Cyber Neon Card',
      description: 'Cyberpunk dark neon UI with cyan and magenta glowing borders and digital matrix badge.',
      features: 'Cyber neon, matrix badge, glowing grid',
      businessType: 'appliances_store',
    },
    {
      id: 'emerald-card',
      projectType: 'business-card',
      title: 'Emerald Organic Card',
      description: 'Deep emerald & mint green organic theme with eco-friendly badge and glass action pills.',
      features: 'Emerald organic, eco badge, glass pills',
      businessType: 'salon',
    },
    {
      id: 'sunset-card',
      projectType: 'business-card',
      title: 'Sunset Horizon Card',
      description: 'Warm sunset orange & rose gold gradient theme with warm frosted glass card layout.',
      features: 'Sunset gradient, rose gold, warm glass',
      businessType: 'beauty_salon',
    },
  ],
  'mini-site': [
    {
      id: 'starter-mini',
      projectType: 'mini-site',
      title: 'Starter Mini Site',
      description: 'Simple one-page scrolling site with essential business sections.',
      features: 'Hero, services, gallery, contact',
      businessType: 'salon',
    },
    {
      id: 'showcase-mini',
      projectType: 'mini-site',
      title: 'Showcase Mini Site',
      description: 'Visual-first mini site focused on photos, trust, and conversion.',
      features: 'Visual hero, testimonials, CTA',
      businessType: 'beauty_salon',
    },
    {
      id: 'corporate-mini',
      projectType: 'mini-site',
      title: 'Corporate Executive Mini',
      description: 'Enterprise dark-mode dashboard mini site with stats counters, bank details & lead form.',
      features: 'Executive dark, stats counters, QR & quote form',
      businessType: 'doctor',
    },
    {
      id: 'creative-mini',
      projectType: 'mini-site',
      title: 'Creative Agency Mini',
      description: 'Ultra-vibrant agency layout with floating hero card, digital solutions grid & payment QR.',
      features: 'Glass hero, creative portfolio, UPI QR, quote form',
      businessType: 'salon',
    },
    {
      id: 'luxury-mini',
      projectType: 'mini-site',
      title: 'Luxury Boutique Mini',
      description: 'High-end onyx and gold luxury atelier site with VIP reservation form and gold payment QR.',
      features: 'Onyx gold, VIP concierge form, gold UPI QR',
      businessType: 'salon',
    },
    {
      id: 'health-mini',
      projectType: 'mini-site',
      title: 'Health & Medical Care Mini',
      description: 'Crisp medical blue mini site with emergency helpline banner, doctor profile & booking form.',
      features: 'Emergency helpline, medical grid, appointment form',
      businessType: 'doctor',
    },
    {
      id: 'fitness-mini',
      projectType: 'mini-site',
      title: 'Fitness & Gym Studio Mini',
      description: 'High-energy dark amber/red fitness studio layout with training packages, workout gallery & free pass booking.',
      features: 'Fitness amber, training grid, workout pass form',
      businessType: 'salon',
    },
    {
      id: 'restaurant-mini',
      projectType: 'mini-site',
      title: 'Gourmet Restaurant & Cafe',
      description: 'Warm culinary fine dining mini site featuring chef special menu grid, food gallery & table reservation.',
      features: 'Warm copper, chef specials, table booking',
      businessType: 'salon',
    },
  ],
  website: [],
};
