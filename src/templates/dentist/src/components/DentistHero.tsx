import { Box, Button, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';

export function DentistHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        py: 8,
        background: 'linear-gradient(180deg, #e1f5fe 0%, #fff 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="h2" color="primary" fontWeight={800}>
          {config.businessName}
        </Typography>
        <Typography variant="h5" color="text.secondary">
          {config.tagline ?? 'Your smile matters'}
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Button variant="contained" size="large" href={telLink(config.phone)} sx={{ mr: 2 }}>
            Book Visit
          </Button>
          <Button variant="outlined" size="large" href={whatsappLink(wa)}>
            WhatsApp
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
