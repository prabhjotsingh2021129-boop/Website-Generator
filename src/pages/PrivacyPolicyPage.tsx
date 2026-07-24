import { Box, Container, Typography, Paper, Divider, Stack, Chip, useTheme } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

export function PrivacyPolicyPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const sections = [
    {
      title: '1. Information We Collect',
      content:
        'When you use SiteGen Pro, we collect minimal personal information necessary to deliver our services. This includes your email address when signing in via OTP, basic business details entered in the site generator forms (e.g. business name, phone number, address, services), and payment details processed securely through Razorpay.',
    },
    {
      title: '2. How We Use Your Information',
      content:
        'We use your data solely to generate and customize your website templates, process order entitlements, deliver source code ZIP downloads, verify account authentication, and provide customer support. We do not sell your personal or business data to third-party advertisers.',
    },
    {
      title: '3. Authentication & Security',
      content:
        'Account security is powered by Firebase Authentication and Resend Email OTP verification. We do not store passwords. Communication between your browser and our servers is strictly encrypted using HTTPS SSL standards.',
    },
    {
      title: '4. Payment Processing',
      content:
        'Payment transactions for Single Project Passes and Agency Passes are handled exclusively by Razorpay. SiteGen Pro never stores full credit/debit card numbers, UPI PINs, or sensitive banking credentials on our servers.',
    },
    {
      title: '5. Data Storage & Retention',
      content:
        'Project configurations and generated site metadata are retained in our MongoDB cloud infrastructure to allow you to edit, regenerate, and re-download your projects within your 90-day entitlement period.',
    },
    {
      title: '6. Cookies & Local Analytics',
      content:
        'We use local browser storage and minimal functional cookies to keep you signed in and persist your active project customization state while using the site builder.',
    },
    {
      title: '7. Your Rights & Data Deletion',
      content:
        'You have the right to request access to your stored project data or request complete deletion of your account and associated project records by emailing support@sitegenpro.com.',
    },
  ];

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Chip
            icon={<LockOutlinedIcon sx={{ fontSize: 16 }} />}
            label="Legal & Security"
            sx={{ mb: 2, fontWeight: 700 }}
          />
          <Typography variant="h3" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.02em' }}>
            Privacy Policy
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
            At SiteGen Pro, we take your privacy and data security very seriously. This Privacy Policy outlines how we collect, use, and protect your information when using our website generator platform and bot tools.
          </Typography>

          <Divider sx={{ my: 4 }} />

          <Stack spacing={4}>
            {sections.map((s) => (
              <Box key={s.title}>
                <Typography variant="h6" fontWeight={800} gutterBottom sx={{ color: 'text.primary' }}>
                  {s.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                  {s.content}
                </Typography>
              </Box>
            ))}
          </Stack>

          <Divider sx={{ my: 4 }} />

          <Typography variant="body2" color="text.secondary">
            If you have any questions regarding this Privacy Policy, please contact our privacy compliance team at{' '}
            <Box component="span" sx={{ fontWeight: 700, color: 'primary.main' }}>
              privacy@sitegenpro.com
            </Box>
            .
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
