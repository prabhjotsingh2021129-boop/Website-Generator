import { PremiumContentLayout } from '@/components/layout/PremiumContentLayout';
import { Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export function ApiStatusPage() {
  return (
    <PremiumContentLayout 
      title="System Status" 
      subtitle="All systems operating normally."
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4, p: 3, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 2, border: '1px solid rgba(34, 197, 94, 0.2)' }}>
        <CheckCircleIcon color="success" fontSize="large" />
        <Box>
          <Typography variant="h6" color="success.main" fontWeight={700}>100% Uptime</Typography>
          <Typography variant="body2" color="success.light">No incidents reported today.</Typography>
        </Box>
      </Box>

      <h3>Core Services</h3>
      <Box sx={{ '& > div': { display: 'flex', justifyContent: 'space-between', p: 2, borderBottom: '1px solid', borderColor: 'divider' } }}>
        <Box>
          <Typography fontWeight={600}>Website Generator AI</Typography>
          <Typography variant="body2" color="text.secondary">Operational</Typography>
        </Box>
        <Typography color="success.main" fontWeight={700}>Up</Typography>
      </Box>
      <Box sx={{ '& > div': { display: 'flex', justifyContent: 'space-between', p: 2, borderBottom: '1px solid', borderColor: 'divider' } }}>
        <Box>
          <Typography fontWeight={600}>Code Exporter (ZIP)</Typography>
          <Typography variant="body2" color="text.secondary">Operational</Typography>
        </Box>
        <Typography color="success.main" fontWeight={700}>Up</Typography>
      </Box>
      <Box sx={{ '& > div': { display: 'flex', justifyContent: 'space-between', p: 2, borderBottom: '1px solid', borderColor: 'divider' } }}>
        <Box>
          <Typography fontWeight={600}>User Dashboard & Auth</Typography>
          <Typography variant="body2" color="text.secondary">Operational</Typography>
        </Box>
        <Typography color="success.main" fontWeight={700}>Up</Typography>
      </Box>

      <h3>Past Incidents</h3>
      <p>No incidents recorded in the last 90 days.</p>
    </PremiumContentLayout>
  );
}
