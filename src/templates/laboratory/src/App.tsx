import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { ContactSection } from '@shared/components/ContactSection';
import { LabHero } from './components/LabHero';
import { TestPackagesTable } from './components/TestPackagesTable';
import { HomeCollectionCTA } from './components/HomeCollectionCTA';
import { LabAbout } from './components/LabAbout';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Packages', href: '#packages' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <LabHero />
      <HomeCollectionCTA />
      <TestPackagesTable />
      <LabAbout />
      <ContactSection />
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
