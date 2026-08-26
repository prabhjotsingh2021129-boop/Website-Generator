import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Alert,
  Chip,
  MenuItem,
  useTheme,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import TelegramIcon from '@mui/icons-material/Telegram';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { BUSINESS_TYPES } from '@/config/businessTypes';
import { usePageSeo } from '@/hooks/usePageSeo';
import { submitContactMessage } from '@/services/api/contactApi';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';

/**
 * Props for the public contact page.
 */
interface IContactPageProps {
  /** Disables route SEO updates when this page is embedded inside another page. */
  disableSeo?: boolean;
}

export function ContactPage({ disableSeo = false }: IContactPageProps) {
  usePageSeo({
    title: 'Contact - SiteGenPro Support',
    description:
      'Contact SiteGenPro for pricing, template guidance, custom requirements, and onboarding help for your digital business card, mini site, or website.',
    path: '/contact',
    keywords:
      'contact sitegenpro, website builder support, mini site help, digital business card support',
    enabled: !disableSeo,
  });

  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: 'doctor',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<FriendlyError | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.message) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitContactMessage(form);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(getFriendlyError(error, 'server'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
            label="Get in Touch"
            sx={{
              mb: 2,
              px: 1.5,
              py: 0.5,
              fontWeight: 700,
              bgcolor: isDark ? 'rgba(79, 70, 229, 0.15)' : 'rgba(79, 70, 229, 0.08)',
              color: isDark ? '#a5b4fc' : '#4f46e5',
              border: '1px solid',
              borderColor: isDark ? 'rgba(79, 70, 229, 0.3)' : 'rgba(79, 70, 229, 0.2)',
            }}
          />
          <Typography
            variant="h2"
            fontWeight={900}
            gutterBottom
            sx={{
              fontSize: { xs: '2.2rem', sm: '3rem', md: '3.75rem' },
              letterSpacing: '-0.03em',
            }}
          >
            We&apos;d Love to Hear From You
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 640, mx: 'auto', fontWeight: 400, fontSize: { xs: '1rem', sm: '1.2rem' } }}
          >
            Have a question about template generation, pricing, or custom agency requirements? Reach out to our team.
          </Typography>
        </Box>

        <Grid container spacing={5} alignItems="start">
          {/* Left Column: Form */}
          <Grid item xs={12} md={7}>
            <Card
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 6,
                bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
              }}
            >
              <CardContent>
                <Typography variant="h5" fontWeight={800} gutterBottom sx={{ mb: 3 }}>
                  Send us a Message
                </Typography>

                {submitted ? (
                  <Alert
                    severity="success"
                    sx={{ borderRadius: 4, py: 2 }}
                    onClose={() => setSubmitted(false)}
                  >
                    Thank you! Your message has been sent successfully. Our team will get back to you within 2 hours.
                  </Alert>
                ) : (
                  <Box component="form" onSubmit={(e) => void handleSubmit(e)}>
                    {submitError && (
                      <Alert severity="error" sx={{ borderRadius: 3, mb: 2 }}>
                        {submitError.message}
                      </Alert>
                    )}
                    <Grid container spacing={2.5}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Your Name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          type="email"
                          label="Email Address"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Contact Number"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          select
                          fullWidth
                          label="Business Category"
                          value={form.businessType}
                          onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                        >
                          {BUSINESS_TYPES.map((bt) => (
                            <MenuItem key={bt.id} value={bt.id}>
                              {bt.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Subject"
                          required
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          multiline
                          rows={4}
                          label="How can we help you?"
                          required
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          fullWidth
                          startIcon={<SendIcon />}
                          disabled={submitting}
                          sx={{
                            py: 1.5,
                            borderRadius: 8,
                            fontWeight: 800,
                            fontSize: '1rem',
                            background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                          }}
                        >
                          {submitting ? 'Sending...' : 'Submit Message'}
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Right Column: Contact info */}
          <Grid item xs={12} md={5}>
            <Stack spacing={3}>
              <Card
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ p: 1.5, borderRadius: 3, bgcolor: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
                    <PhoneIcon />
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                      Direct Phone / WhatsApp
                    </Typography>
                    <Typography
                      component="a"
                      href="tel:+917837893031"
                      variant="body1"
                      fontWeight={700}
                      sx={{ color: 'text.primary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                    >
                      +91 78378 93031
                    </Typography>
                  </Box>
                </Stack>
              </Card>

              <Card
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ p: 1.5, borderRadius: 3, bgcolor: 'rgba(79,70,229,0.1)', color: '#4f46e5' }}>
                    <EmailIcon />
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                      Email Support
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                      support@sitegenpro.in
                    </Typography>
                  </Box>
                </Stack>
              </Card>

              <Card
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ p: 1.5, borderRadius: 3, bgcolor: 'rgba(0,136,204,0.1)', color: '#0088cc' }}>
                    <TelegramIcon />
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                      Telegram Assistant Bot
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                      @LocalBizSiteBot
                    </Typography>
                  </Box>
                </Stack>
              </Card>

              <Card
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ p: 1.5, borderRadius: 3, bgcolor: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
                    <AccessTimeIcon />
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                      Response Time Promise
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                      Under 2 hours (Mon–Sat, 9AM–8PM IST)
                    </Typography>
                  </Box>
                </Stack>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
