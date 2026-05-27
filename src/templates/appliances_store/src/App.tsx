import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { ContactSection } from '@shared/components/ContactSection';
import { AppliancesHero } from './components/AppliancesHero';
import { BrandsSection } from './components/BrandsSection';
import { EmiOffers } from './components/EmiOffers';
import { ProductCategories } from './components/ProductCategories';
import { ServiceCenterBlock } from './components/ServiceCenterBlock';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Brands', href: '#brands' },
  { label: 'Products', href: '#products' },
  { label: 'Service', href: '#service' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <EmiOffers />
      <AppliancesHero />
      <BrandsSection />
      <ProductCategories />
      <ServiceCenterBlock />
      <ContactSection />
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
