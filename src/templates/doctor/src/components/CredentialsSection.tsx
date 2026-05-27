import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function CredentialsSection() {
  const config = useSiteConfig();
  const meta = config.templateMeta as {
    qualifications?: string;
    registrationNumber?: string;
  };

  return (
    <Box id="credentials" component="section" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} md={7}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              About {config.ownerName}
            </Typography>
            <Typography color="text.secondary" paragraph>
              {config.about}
            </Typography>
          </Grid>
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3 }} elevation={2}>
              <VerifiedIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
              {meta?.qualifications && (
                <Typography variant="h6">{meta.qualifications}</Typography>
              )}
              {meta?.registrationNumber && (
                <Typography color="text.secondary">
                  Reg. No: {meta.registrationNumber}
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
