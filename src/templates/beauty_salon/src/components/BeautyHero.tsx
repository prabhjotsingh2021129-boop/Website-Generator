import { Box, Button, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';

export function BeautyHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        py: 10,
        textAlign: 'center',
        background: 'linear-gradient(180deg, #fce4ec 0%, #f8bbd9 40%, #fff 100%)',
      }}
    >
      <Container maxWidth="sm">
        <Typography variant="overline" color="secondary" letterSpacing={4}>
          BEAUTY & BRIDAL
        </Typography>
        <Typography variant="h2" color="primary" fontWeight={300} sx={{ fontFamily: 'Georgia, serif' }}>
          {config.businessName}
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
          {config.tagline}
        </Typography>
        <Button variant="contained" color="primary" size="large" sx={{ mt: 4, borderRadius: 8 }} href={whatsappLink(wa, 'Book bridal consultation')}>
          Book Consultation
        </Button>
      </Container>
    </Box>
  );
}
