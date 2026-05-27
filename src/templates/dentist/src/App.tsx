import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { GallerySection } from '@shared/components/GallerySection';
import { ContactSection } from '@shared/components/ContactSection';
import { DentistHero } from './components/DentistHero';
import { EmergencyBanner } from './components/EmergencyBanner';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DentistAbout } from './components/DentistAbout';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <EmergencyBanner />
      <DentistHero />
      <DentistAbout />
      <TreatmentsSection />
      <GallerySection />
      <ContactSection />
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
