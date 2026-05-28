import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { GallerySection } from '@shared/components/GallerySection';
import { ContactSection } from '@shared/components/ContactSection';
import { TestimonialsSection } from '@shared/components/TestimonialsSection';
import { FAQSection } from '@shared/components/FAQSection';
import { ScrollReveal } from '@shared/components/ScrollReveal';
import { BeautyHero } from './components/BeautyHero';
import { BridalSection } from './components/BridalSection';
import { PackagesSection } from './components/PackagesSection';
import { BeautyServices } from './components/BeautyServices';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Packages', href: '#packages' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#fff5f8' }}>
      <SiteNav links={NAV} />
      <BeautyHero />
      <ScrollReveal><BridalSection /></ScrollReveal>
      <ScrollReveal><PackagesSection /></ScrollReveal>
      <ScrollReveal><BeautyServices /></ScrollReveal>
      <ScrollReveal><TestimonialsSection /></ScrollReveal>
      <ScrollReveal><GallerySection /></ScrollReveal>
      <ScrollReveal><FAQSection /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
