import { Box, Container, Typography, TextField, Button, Grid, useTheme } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export function ContactPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ minHeight: '100vh', pt: { xs: 16, md: 24 }, pb: 12, bgcolor: 'background.default', position: 'relative' }}>
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h1" fontWeight={900} sx={{ fontSize: { xs: '3rem', md: '4rem' }, letterSpacing: '-0.03em', mb: 3 }}>
            Get in touch
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
            Have a question or need a custom enterprise plan? We'd love to hear from you.
          </Typography>
        </Box>

        <Box sx={{ 
          bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
          borderRadius: 6,
          p: { xs: 4, md: 6 },
          boxShadow: isDark ? '0 0 0 1px rgba(255,255,255,0.05), 0 20px 40px -10px rgba(0,0,0,0.5)' : '0 0 0 1px rgba(0,0,0,0.05), 0 20px 40px -10px rgba(0,0,0,0.05)',
          backdropFilter: 'blur(20px)'
        }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <TextField fullWidth label="First Name" variant="outlined" />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField fullWidth label="Last Name" variant="outlined" />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Email Address" variant="outlined" type="email" />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Message" variant="outlined" multiline rows={6} />
            </Grid>
            <Grid item xs={12}>
              <Button 
                variant="contained" 
                size="large" 
                endIcon={<SendIcon />}
                sx={{ 
                  py: 1.5, px: 4, borderRadius: 3, fontWeight: 700,
                  background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                  boxShadow: '0 8px 20px -4px rgba(236,72,153,0.4)',
                }}
              >
                Send Message
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
