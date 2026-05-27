import { Box, Button, Container, Typography } from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';

export function LabHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box id="home" component="section" sx={{ py: 8, bgcolor: 'primary.main', color: '#fff' }}>
      <Container maxWidth="lg">
        <ScienceIcon sx={{ fontSize: 48 }} />
        <Typography variant="h3" fontWeight={700}>
          {config.businessName}
        </Typography>
        <Typography variant="h6" sx={{ mt: 1, opacity: 0.9 }}>
          {config.tagline}
        </Typography>
        <Button variant="contained" color="secondary" sx={{ mt: 3, mr: 2 }} href={whatsappLink(wa, 'Book home collection')}>
          Book Home Collection
        </Button>
        <Button variant="outlined" sx={{ color: '#fff', borderColor: '#fff', mt: 3 }} href={telLink(config.phone)}>
          Call Lab
        </Button>
      </Container>
    </Box>
  );
}
