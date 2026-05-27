import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function ShoesAbout() {
  const config = useSiteConfig();
  return (
    <Box component="section" sx={{ py: 4, bgcolor: 'grey.50' }}>
      <Container maxWidth="md">
        <Typography>{config.about}</Typography>
      </Container>
    </Box>
  );
}
