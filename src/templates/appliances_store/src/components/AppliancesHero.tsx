import { Box, Button, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';

export function AppliancesHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box id="home" component="section" sx={{ py: 8, bgcolor: 'grey.900', color: '#fff' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={700}>
          {config.businessName}
        </Typography>
        <Typography variant="h6" sx={{ mt: 1, color: 'secondary.main' }}>
          {config.tagline}
        </Typography>
        <Typography sx={{ mt: 2, maxWidth: 600 }} color="grey.400">
          {config.about}
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Button variant="contained" color="secondary" href={telLink(config.phone)} sx={{ mr: 2 }}>
            Call Store
          </Button>
          <Button variant="outlined" sx={{ color: '#fff', borderColor: '#fff' }} href={whatsappLink(wa)}>
            Get Quote
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
