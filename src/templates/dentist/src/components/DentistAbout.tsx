import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function DentistAbout() {
  const config = useSiteConfig();
  return (
    <Box component="section" sx={{ py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h5" fontWeight={600} gutterBottom>
          {config.ownerName}
        </Typography>
        <Typography color="text.secondary">{config.about}</Typography>
      </Container>
    </Box>
  );
}
