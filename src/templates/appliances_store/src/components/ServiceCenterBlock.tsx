import { Box, Button, Container, Paper, Typography, alpha } from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink } from '@shared/utils/links';
import { fadeInUp } from '@shared/theme/animations';

export function ServiceCenterBlock() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { serviceCenterPhone?: string };
  const servicePhone = meta?.serviceCenterPhone || config.phone;

  return (
    <Box id="service" component="section" sx={{ py: 10, bgcolor: 'grey.50' }}>
      <Container maxWidth="md" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 4, md: 6 }, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 4, 
            flexWrap: 'wrap',
            borderRadius: 6,
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: '0 20px 40px -10px rgb(0 0 0 / 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Box 
            sx={{ 
              width: 80, 
              height: 80, 
              borderRadius: '50%', 
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), 
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <BuildIcon sx={{ fontSize: 40 }} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 250 }}>
            <Typography variant="h4" fontWeight={800} gutterBottom>
              Official Service Center
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
              Installation, warranty repairs, and AMC support for all sold products. Our trained technicians ensure your appliances run perfectly.
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            size="large"
            href={telLink(servicePhone)}
            sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8, whiteSpace: 'nowrap' }}
          >
            Service: {servicePhone}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
