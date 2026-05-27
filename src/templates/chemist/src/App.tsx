import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { GallerySection } from '@shared/components/GallerySection';
import { ContactSection } from '@shared/components/ContactSection';
import { ChemistHero } from './components/ChemistHero';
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
      <ChemistAbout />
      <ChemistServices />
      <GallerySection />
      <ContactSection />
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
