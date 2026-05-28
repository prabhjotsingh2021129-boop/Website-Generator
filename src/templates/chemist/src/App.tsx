import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { GallerySection } from '@shared/components/GallerySection';
import { ContactSection } from '@shared/components/ContactSection';
import { TestimonialsSection } from '@shared/components/TestimonialsSection';
import { FAQSection } from '@shared/components/FAQSection';
import { ScrollReveal } from '@shared/components/ScrollReveal';
import { ChemistHero } from './components/ChemistHero';
import { TrustSection } from './components/TrustSection';
import { ChemistAbout } from './components/ChemistAbout';
import { ChemistServices } from './components/ChemistServices';
import { DeliveryBanner } from './components/DeliveryBanner';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Medicines', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <DeliveryBanner />
      <ChemistHero />
      <ScrollReveal><TrustSection /></ScrollReveal>
      <ScrollReveal><ChemistAbout /></ScrollReveal>
      <ScrollReveal><ChemistServices /></ScrollReveal>
      <ScrollReveal><TestimonialsSection /></ScrollReveal>
      <ScrollReveal><GallerySection /></ScrollReveal>
      <ScrollReveal><FAQSection /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
