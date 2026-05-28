import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { GallerySection } from '@shared/components/GallerySection';
import { ContactSection } from '@shared/components/ContactSection';
import { TestimonialsSection } from '@shared/components/TestimonialsSection';
import { FAQSection } from '@shared/components/FAQSection';
import { ScrollReveal } from '@shared/components/ScrollReveal';
import { SalonHero } from './components/SalonHero';
import { SalonAbout } from './components/SalonAbout';
import { SalonServices } from './components/SalonServices';
import { StylistsSection } from './components/StylistsSection';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Stylists', href: '#stylists' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <SalonHero />
      <ScrollReveal><SalonAbout /></ScrollReveal>
      <ScrollReveal><SalonServices /></ScrollReveal>
      <ScrollReveal><StylistsSection /></ScrollReveal>
      <ScrollReveal><TestimonialsSection /></ScrollReveal>
      <ScrollReveal><GallerySection /></ScrollReveal>
      <ScrollReveal><FAQSection /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
