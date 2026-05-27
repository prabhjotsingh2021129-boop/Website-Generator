import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { ContactSection } from '@shared/components/ContactSection';
import { DoctorHero } from './components/DoctorHero';
import { CredentialsSection } from './components/CredentialsSection';
import { DoctorServices } from './components/DoctorServices';
import { TrustSection } from './components/TrustSection';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <DoctorHero />
      <CredentialsSection />
      <DoctorServices />
      <TrustSection />
      <ContactSection />
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
