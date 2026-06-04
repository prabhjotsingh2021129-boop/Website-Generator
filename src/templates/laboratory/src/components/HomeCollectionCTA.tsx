import { Box } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function HomeCollectionCTA() {
  const meta = useSiteConfig().templateMeta as { homeCollection?: boolean };
  if (!meta?.homeCollection) return null;
  return (
    <Box sx={{ bgcolor: 'success.main', color: '#fff', py: 1, textAlign: 'center', typography: 'body2', fontWeight: 600, letterSpacing: 0.5 }}>
      Free home sample collection available — reports on WhatsApp & pickup at lab.
    </Box>
  );
}
