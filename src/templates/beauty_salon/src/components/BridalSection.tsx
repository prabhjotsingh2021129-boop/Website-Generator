import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function BridalSection() {
  const config = useSiteConfig();

  return (
    <Box id="bridal" component="section" sx={{ py: 6 }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography variant="h4" color="primary" fontFamily="Georgia, serif" gutterBottom>
          Bridal Specialists
        </Typography>
        <Typography color="text.secondary" paragraph>
          {config.about}
        </Typography>
        <Typography variant="subtitle1">— {config.ownerName}</Typography>
      </Container>
    </Box>
  );
}
