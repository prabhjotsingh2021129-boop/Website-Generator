import { Box } from '@mui/material';
import { SiteNav } from '@shared/components/SiteNav';
import { StickyCTA } from '@shared/components/StickyCTA';
import { SiteFooter } from '@shared/components/SiteFooter';
import { GallerySection } from '@shared/components/GallerySection';
import { ContactSection } from '@shared/components/ContactSection';
import { ShoesHero } from './components/ShoesHero';
import { CollectionsSection } from './components/CollectionsSection';
import { SizeGuide } from './components/SizeGuide';
import { ShoesAbout } from './components/ShoesAbout';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Size Guide', href: '#size-guide' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SiteNav links={NAV} />
      <ShoesHero />
      <CollectionsSection />
      <SizeGuide />
      <ShoesAbout />
      <GallerySection />
      <ContactSection />
      <SiteFooter />
      <StickyCTA />
    </Box>
  );
}
