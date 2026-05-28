import { Box, Card, CardContent, Container, Grid, Typography, alpha } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import { scaleUp } from '@shared/theme/animations';

const FEATURES = [
  { icon: LocalShippingIcon, title: 'Free Delivery', desc: 'Fast and free delivery on all major appliances.' },
  { icon: AutorenewIcon, title: 'Easy Returns', desc: 'Hassle-free 7-day return policy.' },
  { icon: VerifiedUserIcon, title: 'Brand Warranty', desc: '100% genuine products with full manufacturer warranty.' },
  { icon: MonetizationOnIcon, title: 'Best Prices', desc: 'Price match guarantee on all leading brands.' },
];

export function FeaturesSection() {
  return (
    <Box component="section" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Why Choose Us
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
                      bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.1), 
                      color: 'secondary.main',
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
