import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function EmiOffers() {
  const meta = useSiteConfig().templateMeta as { emiAvailable?: boolean };
  if (!meta?.emiAvailable) return null;

  return (
    <Box sx={{ bgcolor: 'secondary.main', py: 1, textAlign: 'center' }}>
      <Container>
        <Typography fontWeight={700} color="secondary.contrastText">
          ⚡ Easy EMI available on all major brands — 0% on select models
        </Typography>
      </Container>
    </Box>
  );
}
