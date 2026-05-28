import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { ContactSection } from '@shared/components/ContactSection';
import { TestimonialsSection } from '@shared/components/TestimonialsSection';
import { FAQSection } from '@shared/components/FAQSection';
import { ScrollReveal } from '@shared/components/ScrollReveal';
import { LabHero } from './components/LabHero';
import { TestPackagesTable } from './components/TestPackagesTable';
import { HomeCollectionCTA } from './components/HomeCollectionCTA';
import { LabAbout } from './components/LabAbout';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Tests', href: '#tests' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <HomeCollectionCTA />
      <LabHero />
      <ScrollReveal><LabAbout /></ScrollReveal>
      <ScrollReveal><TestPackagesTable /></ScrollReveal>
      <ScrollReveal><TestimonialsSection /></ScrollReveal>
      <ScrollReveal><FAQSection /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
