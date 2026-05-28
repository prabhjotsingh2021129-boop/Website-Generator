import { Box, Card, CardContent, Container, Grid, Typography, alpha } from '@mui/material';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import VerifiedIcon from '@mui/icons-material/Verified';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { scaleUp } from '@shared/theme/animations';

const FEATURES = [
  { icon: VerifiedIcon, title: '100% Genuine', desc: 'All medicines are sourced from authorized distributors.' },
  { icon: AccessTimeIcon, title: '24/7 Support', desc: 'We are here for your health emergencies.' },
  { icon: HealthAndSafetyIcon, title: 'Safety First', desc: 'Temperature controlled storage for sensitive medicines.' },
  { icon: LocalHospitalIcon, title: 'Expert Advice', desc: 'Qualified pharmacists available for consultation.' },
];

export function TrustSection() {
  return (
    <Box component="section" sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Why Trust Us
        </Typography>
        <Grid container spacing={4}>
          {FEATURES.map((f, idx) => (
            <Grid item xs={12} sm={6} md={3} key={f.title} sx={{ animation: `${scaleUp} 0.5s ease-out ${idx * 0.1}s both` }}>
              <Card elevation={0} sx={{ height: '100%', textAlign: 'center', bgcolor: 'transparent' }}>
                <CardContent>
                  <Box 
                    sx={{ 
                      width: 72, 
                      height: 72, 
                      borderRadius: '50%', 
                      bgcolor: (theme) => alpha(theme.palette.success.main, 0.1), 
                      color: 'success.main',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3,
                    }}
                  >
                    <f.icon sx={{ fontSize: 36 }} />
                  </Box>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
                    {f.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {f.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
