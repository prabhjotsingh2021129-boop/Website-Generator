import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { ContactSection } from '@shared/components/ContactSection';
import { StoreHero } from './components/StoreHero';
import { OffersBanner } from './components/OffersBanner';
import { CategoriesGrid } from './components/CategoriesGrid';
import { StoreAbout } from './components/StoreAbout';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Categories', href: '#categories' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <OffersBanner />
      <StoreHero />
      <CategoriesGrid />
      <StoreAbout />
      <ContactSection />
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
