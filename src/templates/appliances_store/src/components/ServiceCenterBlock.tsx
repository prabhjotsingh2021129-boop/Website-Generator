import { Box, Button, Container, Paper, Typography } from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink } from '@shared/utils/links';

export function ServiceCenterBlock() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { serviceCenterPhone?: string };
  const servicePhone = meta?.serviceCenterPhone || config.phone;

  return (
    <Box id="service" component="section" sx={{ py: 6 }}>
      <Container maxWidth="md">
        <Paper sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <BuildIcon color="primary" sx={{ fontSize: 48 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" fontWeight={600}>
              Service Center
            </Typography>
            <Typography color="text.secondary">
              Installation, warranty repairs, and AMC support for all sold products.
            </Typography>
          </Box>
          <Button variant="contained" href={telLink(servicePhone)}>
            Service: {servicePhone}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
