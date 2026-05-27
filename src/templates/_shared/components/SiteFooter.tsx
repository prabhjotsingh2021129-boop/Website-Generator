import { Box, Container, Link, Typography } from '@mui/material';
import { useSiteConfig } from '../context/SiteConfigContext';
import { fullAddress } from '../utils/links';

export function SiteFooter() {
  const config = useSiteConfig();
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ bgcolor: 'grey.900', color: 'grey.100', py: 4, mt: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h6" gutterBottom>
          {config.businessName}
        </Typography>
        <Typography variant="body2" color="grey.400" paragraph>
          {fullAddress(config)}
        </Typography>
        <Typography variant="body2" color="grey.500">
          © {year} {config.businessName}. All rights reserved.
        </Typography>
        {config.showPrabhjotCredit !== false && (
          <Typography variant="caption" display="block" sx={{ mt: 2, color: 'grey.600' }}>
            Website by Prabhjot
          </Typography>
        )}
        <Box sx={{ mt: 1 }}>
          {config.social.facebook && (
            <Link href={config.social.facebook} color="inherit" sx={{ mr: 2 }} target="_blank" rel="noreferrer">
              Facebook
            </Link>
          )}
          {config.social.instagram && (
            <Link href={config.social.instagram} color="inherit" sx={{ mr: 2 }} target="_blank" rel="noreferrer">
              Instagram
            </Link>
          )}
          {config.social.youtube && (
            <Link href={config.social.youtube} color="inherit" target="_blank" rel="noreferrer">
              YouTube
            </Link>
          )}
        </Box>
      </Container>
    </Box>
  );
}
