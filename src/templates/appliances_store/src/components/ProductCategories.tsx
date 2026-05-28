import { Box, Card, CardContent, Container, Grid, Typography, alpha } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { scaleUp } from '@shared/theme/animations';

export function ProductCategories() {
  const config = useSiteConfig();

  return (
    <Box id="products" component="section" sx={{ py: { xs: 8, md: 10 }, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ mb: 6 }}>
          Product Categories
        </Typography>
        <Grid container spacing={3}>
          {config.services.map((s, idx) => (
            <Grid item xs={12} sm={6} md={3} key={s.title} sx={{ animation: `${scaleUp} 0.5s ease-out ${idx * 0.1}s both` }}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%', 
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: (theme) => `0 12px 24px -8px ${alpha(theme.palette.primary.main, 0.2)}`,
                    borderColor: 'primary.main'
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box 
                    sx={{ 
                      width: 64, 
                      height: 64, 
                      borderRadius: '50%', 
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                      fontSize: '2rem'
                    }}
                  >
                    📺
                  </Box>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
                    {s.title}
                  </Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {s.description}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
