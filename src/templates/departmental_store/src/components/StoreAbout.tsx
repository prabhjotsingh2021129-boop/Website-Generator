import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function StoreAbout() {
  const config = useSiteConfig();
  return (
    <Box component="section" sx={{ py: 4, bgcolor: 'grey.100' }}>
      <Container maxWidth="md">
        <Typography paragraph>{config.about}</Typography>
        <Typography variant="subtitle2">Owner: {config.ownerName}</Typography>
      </Container>
    </Box>
  );
}
