import { Box, Container, Typography, Grid, Button, useTheme } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const TIERS = [
  {
    title: 'Hobby',
    price: '$0',
    subtitle: 'Perfect for exploring',
    features: ['1 AI generated website', 'Basic templates', 'Community support', 'Watermarked exports'],
    buttonText: 'Get Started Free',
    isPopular: false
  },
  {
    title: 'Pro',
    price: '$29',
    period: '/mo',
    subtitle: 'For serious businesses',
    features: ['Unlimited AI generations', 'Premium templates', 'No watermarks', 'Priority email support', 'Custom domain setup guide'],
    buttonText: 'Start Pro Trial',
    isPopular: true
  },
  {
    title: 'Agency',
    price: '$99',
    period: '/mo',
    subtitle: 'Scale your operations',
    features: ['Everything in Pro', 'White-label exports', 'Dedicated account manager', 'API Access', 'Custom component requests'],
    buttonText: 'Contact Sales',
    isPopular: false
  }
];

export function PricingPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ minHeight: '100vh', pt: { xs: 16, md: 24 }, pb: 12, bgcolor: 'background.default', position: 'relative' }}>
      
      {/* Glow */}
      <Box sx={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100vw', height: '800px',
        background: isDark 
          ? 'radial-gradient(ellipse at top, rgba(236,72,153,0.15), transparent 60%)'
          : 'radial-gradient(ellipse at top, rgba(236,72,153,0.05), transparent 60%)',
        pointerEvents: 'none'
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 10, md: 12 } }}>
          <Typography variant="h1" fontWeight={900} sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, letterSpacing: '-0.03em', mb: 3 }}>
            Simple, transparent pricing
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', fontWeight: 400 }}>
            No hidden fees. No surprise charges. Choose the plan that fits your business needs.
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="center">
          {TIERS.map((tier, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Box sx={{
                p: { xs: 4, md: 5 },
                bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                borderRadius: 6,
                border: '1px solid',
                borderColor: tier.isPopular ? 'primary.main' : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                boxShadow: tier.isPopular 
                  ? (isDark ? '0 0 0 1px rgba(79,70,229,0.5), 0 30px 60px -15px rgba(79,70,229,0.3)' : '0 0 0 1px rgba(79,70,229,0.3), 0 30px 60px -15px rgba(79,70,229,0.2)')
                  : (isDark ? '0 20px 40px -10px rgba(0,0,0,0.5)' : '0 20px 40px -10px rgba(0,0,0,0.05)'),
                transform: tier.isPopular ? { md: 'scale(1.05)' } : 'none',
                position: 'relative',
                zIndex: tier.isPopular ? 2 : 1
              }}>
                {tier.isPopular && (
                  <Box sx={{ 
                    position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)',
                    bgcolor: 'primary.main', color: '#fff', px: 2, py: 0.5, borderRadius: 10,
                    fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase'
                  }}>
                    Most Popular
                  </Box>
                )}
                
                <Typography variant="h5" fontWeight={700} gutterBottom>{tier.title}</Typography>
                <Typography variant="body2" color="text.secondary" mb={4}>{tier.subtitle}</Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 4 }}>
                  <Typography variant="h2" fontWeight={900} letterSpacing="-0.03em">{tier.price}</Typography>
                  {tier.period && <Typography variant="h6" color="text.secondary" ml={1}>{tier.period}</Typography>}
                </Box>
                
                <Button 
                  variant={tier.isPopular ? 'contained' : 'outlined'} 
                  fullWidth 
                  size="large"
                  sx={{ 
                    borderRadius: 3, py: 1.5, fontWeight: 700, mb: 4,
                    ...(tier.isPopular && {
                      background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                      border: 'none',
                    })
                  }}
                >
                  {tier.buttonText}
                </Button>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {tier.features.map((feat, j) => (
                    <Box key={j} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <CheckCircleOutlineIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                      <Typography variant="body2" fontWeight={500}>{feat}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
