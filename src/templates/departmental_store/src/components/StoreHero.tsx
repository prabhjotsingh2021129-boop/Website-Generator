import { Box, Button, Container, Typography } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';

export function StoreHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box id="home" component="section" sx={{ py: 8, background: 'linear-gradient(90deg, #b71c1c, #e65100)' }}>
      <Container maxWidth="lg" sx={{ color: '#fff' }}>
        <StorefrontIcon sx={{ fontSize: 56 }} />
        <Typography variant="h2" fontWeight={800}>
          {config.businessName}
        </Typography>
        <Typography variant="h6" sx={{ mt: 1 }}>
          {config.tagline}
        </Typography>
        <Button variant="contained" sx={{ mt: 3, bgcolor: '#fff', color: 'primary.main' }} href={whatsappLink(wa, 'Order groceries')}>
          WhatsApp Order
        </Button>
      </Container>
    </Box>
  );
}
