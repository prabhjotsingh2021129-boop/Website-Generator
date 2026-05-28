import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { GallerySection } from '@shared/components/GallerySection';
import { ContactSection } from '@shared/components/ContactSection';
import { TestimonialsSection } from '@shared/components/TestimonialsSection';
import { FAQSection } from '@shared/components/FAQSection';
import { ScrollReveal } from '@shared/components/ScrollReveal';
import { ShoesHero } from './components/ShoesHero';
import { CollectionsSection } from './components/CollectionsSection';
import { SizeGuide } from './components/SizeGuide';
import { ShoesAbout } from './components/ShoesAbout';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <ShoesHero />
      <ScrollReveal><CollectionsSection /></ScrollReveal>
      <ScrollReveal><SizeGuide /></ScrollReveal>
      <ScrollReveal><ShoesAbout /></ScrollReveal>
      <ScrollReveal><TestimonialsSection /></ScrollReveal>
      <ScrollReveal><GallerySection /></ScrollReveal>
      <ScrollReveal><FAQSection /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
