import { Box, Container, Typography, Paper, Divider, Stack, Chip, useTheme } from '@mui/material';
import GavelIcon from '@mui/icons-material/Gavel';

export function TermsOfServicePage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const terms = [
    {
      title: '1. Acceptance of Terms',
      content:
        'By accessing or using SiteGen Pro, creating a project, or purchasing a Single Project Pass, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.',
    },
    {
      title: '2. Project Entitlement & Publishing',
      content:
        'A paid project plan grants publishing access for that specific project for the duration selected at checkout. Manage and update your hosted project through SiteGen Pro. Source-code downloads are not included.',
    },
    {
      title: '3. Intellectual Property & Ownership',
      content:
        'You retain ownership of the business content, text, logos, and images you upload or input into SiteGen Pro. Your project plan provides access to use the selected template through the hosted publishing service.',
    },
    {
      title: '4. Acceptable Use Policy',
      content:
        'You agree not to use SiteGen Pro to create websites promoting illegal activities, fraudulent schemes, malware, hate speech, or deceptive business practices. We reserve the right to revoke access to projects violating this policy.',
    },
    {
      title: '5. Payment & Refund Terms',
      content:
        'Payments are processed in INR through the payment methods available at checkout. Because previews are available before purchase, refunds are granted only in cases of technical failure where the purchased publishing service cannot be provided.',
    },
    {
      title: '6. Limitation of Liability',
      content:
        'SiteGen Pro is provided "as is" without warranty of any kind. Availability may be affected by maintenance or outages of hosting, network, and other third-party service providers.',
    },
  ];

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip
            icon={<GavelIcon sx={{ fontSize: 16 }} />}
            label="Terms & Conditions"
            sx={{ mb: 2, fontWeight: 700 }}
          />
          <Typography variant="h3" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.02em' }}>
            Terms of Service
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Last Updated: July 24, 2026
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 6 },
            borderRadius: 6,
            bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
          }}
        >
          <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8, mb: 4 }}>
            Please read these Terms of Service carefully before creating or publishing projects with SiteGen Pro.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Stack spacing={4}>
            {terms.map((t) => (
              <Box key={t.title}>
                <Typography variant="h6" fontWeight={800} gutterBottom sx={{ color: 'text.primary' }}>
                  {t.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                  {t.content}
                </Typography>
              </Box>
            ))}
          </Stack>

          <Divider sx={{ my: 4 }} />

          <Typography variant="body2" color="text.secondary">
            For inquiries regarding our terms or enterprise agreements, please contact{' '}
            <Box component="span" sx={{ fontWeight: 700, color: 'primary.main' }}>
              legal@sitegenpro.com
            </Box>
            .
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
