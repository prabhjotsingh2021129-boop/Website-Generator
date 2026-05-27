import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function SalonAbout() {
  const config = useSiteConfig();
  return (
    <Box id="about" component="section" sx={{ py: 6 }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography variant="overline" color="secondary">
          About us
        </Typography>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Meet {config.ownerName}
        </Typography>
        <Typography color="text.secondary">{config.about}</Typography>
      </Container>
    </Box>
  );
}
