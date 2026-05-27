import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function LabAbout() {
  const config = useSiteConfig();
  return (
    <Box component="section" sx={{ py: 4, bgcolor: 'grey.50' }}>
      <Container maxWidth="md">
        <Typography variant="body1" color="text.secondary">
          {config.about}
        </Typography>
        <Typography variant="subtitle2" sx={{ mt: 2 }}>
          — {config.ownerName}
        </Typography>
      </Container>
    </Box>
  );
}
