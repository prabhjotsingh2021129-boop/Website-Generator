import { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Stack,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SecurityIcon from '@mui/icons-material/Security';
import StarIcon from '@mui/icons-material/Star';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import LanguageIcon from '@mui/icons-material/Language';
import LayersIcon from '@mui/icons-material/Layers';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { getPublicPricingMatrix } from '@/services/api/billingApi';
import { usePageSeo } from '@/hooks/usePageSeo';

type TPricingMatrix = Record<'business-card' | 'mini-site' | 'website', Record<1 | 2 | 5, number>>;

const DEFAULT_PRICING_MATRIX: TPricingMatrix = {
  'business-card': { 1: 300, 2: 500, 5: 1000 },
  'mini-site': { 1: 500, 2: 800, 5: 2000 },
  website: { 1: 1000, 2: 1800, 5: 3500 },
};

export function PricingPage() {
  usePageSeo({
    title: 'Pricing - Digital Business Card, Mini Site & Website Plans',
    description:
      'Compare SiteGenPro pricing plans for digital business cards, mini sites, and full websites. Transparent INR pricing with 1-year, 2-year, and 5-year options.',
    path: '/pricing',
    keywords:
      'sitegenpro pricing, digital business card price, mini website price, full website pricing india',
  });

  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [selectedDuration, setSelectedDuration] = useState<1 | 2 | 5>(1);
  const [pricingMatrix, setPricingMatrix] = useState<TPricingMatrix>(DEFAULT_PRICING_MATRIX);

  useEffect(() => {
    let cancelled = false;
    void getPublicPricingMatrix()
      .then((response) => {
        if (!cancelled) {
          setPricingMatrix(response.matrixInr);
        }
      })
      .catch(() => {
        // Keep default matrix when pricing API is unavailable.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const pricingData = [
    {
      id: 'business-card',
      title: 'Digital Business Card',
      subtitle: 'NFC & QR Visiting Card',
      icon: <CreditCardIcon sx={{ fontSize: 28, color: '#a855f7' }} />,
      prices: pricingMatrix['business-card'],
      savings: { 1: '', 2: 'Save 17%', 5: 'Save 33%' },
      description: 'Compact digital profile with live contact saving, social links, and QR code.',
      features: [
        'NFC & Shareable QR Code',
        'One-Tap Save Contact',
        'Social Media Matrix',
        'Complete ZIP Source Code',
        'Live Host Access',
      ],
      popular: false,
      ctaText: 'Build Business Card',
      to: '/templates/business-card',
      accentColor: '#a855f7',
    },
    {
      id: 'mini-site',
      title: 'Mini Website',
      subtitle: 'Single-Page Business Profile',
      icon: <LanguageIcon sx={{ fontSize: 28, color: '#38bdf8' }} />,
      prices: pricingMatrix['mini-site'],
      savings: { 1: '', 2: 'Save 20%', 5: 'Save 20%' },
      description: 'Single-page business showcase with services grid, UPI QR, and lead quote form.',
      features: [
        'Everything in Business Card',
        'Single-Page Smooth Scroll',
        'Digital Services & Solutions Grid',
        'Bank Details & UPI Payment QR',
        'Get a Quote Lead Form',
      ],
      popular: true,
      ctaText: 'Build Mini Website',
      to: '/templates/mini-site',
      accentColor: '#38bdf8',
    },
    {
      id: 'website',
      title: 'Full Website',
      subtitle: 'Multi-Page Business Site',
      icon: <LayersIcon sx={{ fontSize: 28, color: '#ec4899' }} />,
      prices: pricingMatrix.website,
      savings: { 1: '', 2: 'Save 10%', 5: 'Save 30%' },
      description: 'Complete multi-page corporate website with rich section depth and custom design tools.',
      features: [
        'Everything in Mini Website',
        'Multi-Page Structure & Navigation',
        'Rich Section Custom Builder',
        'Local SEO & Schema.org Metadata',
        'Full React Source Code Export',
      ],
      popular: false,
      ctaText: 'Build Full Website',
      to: '/templates/website',
      accentColor: '#ec4899',
    },
  ];

  const faqs = [
    {
      q: 'How does plan validity duration work?',
      a: 'When you purchase a project plan (1 Year, 2 Years, or 5 Years), your website entitlement remains active for that entire duration. You can re-edit, update, publish live, and re-download source code ZIP archives anytime during your plan.',
    },
    {
      q: 'Do I own the generated source code?',
      a: 'Yes! Once you download the ZIP file, you own 100% of the code forever. You can host it independently on Vercel, Netlify, Hostinger, or your own server with zero ongoing licensing fees.',
    },
    {
      q: 'How does payment processing work?',
      a: 'All payments are processed securely in INR via Razorpay (supporting UPI, Credit/Debit cards, Net Banking, and Wallets). Transactions are encrypted and signature-verified.',
    },
    {
      q: 'Can I preview my website before paying?',
      a: 'Yes! You can customize, preview, and test your site live for free. Payment is only required when you are ready to publish live or download the source code.',
    },
  ];

  return (
    <Box sx={{ py: { xs: 4, sm: 6, md: 10 }, bgcolor: 'background.default', overflowX: 'hidden' }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, sm: 6, md: 8 } }}>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
            label="Transparent Pricing"
            sx={{
              mb: 2,
              px: 1.5,
              py: 0.5,
              fontWeight: 700,
              bgcolor: isDark ? 'rgba(236, 72, 153, 0.15)' : 'rgba(236, 72, 153, 0.08)',
              color: isDark ? '#f472b6' : '#db2777',
              border: '1px solid',
              borderColor: isDark ? 'rgba(236, 72, 153, 0.3)' : 'rgba(236, 72, 153, 0.2)',
            }}
          />
          <Typography
            variant="h2"
            fontWeight={900}
            gutterBottom
            sx={{
              fontSize: { xs: '1.75rem', sm: '2.8rem', md: '3.75rem' },
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
            }}
          >
            Simple, Honest Pricing
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 680, mx: 'auto', fontWeight: 400, fontSize: { xs: '0.88rem', sm: '1.05rem', md: '1.2rem' } }}
          >
            Choose your project format and plan duration. Pay once per project with zero hidden fees.
          </Typography>

          {/* Duration Toggle Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 3, sm: 4 }, maxWidth: '100%', overflowX: 'auto' }}>
            <ToggleButtonGroup
              exclusive
              value={selectedDuration}
              onChange={(_, val: 1 | 2 | 5 | null) => val && setSelectedDuration(val)}
              sx={{
                bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                p: 0.5,
                borderRadius: '16px',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                maxWidth: '100%',
              }}
            >
              <ToggleButton
                value={1}
                sx={{
                  px: { xs: 1.5, sm: 3 },
                  py: { xs: 0.8, sm: 1 },
                  fontWeight: 800,
                  fontSize: { xs: '0.75rem', sm: '0.92rem' },
                  borderRadius: '12px !important',
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  color: selectedDuration === 1 ? '#ffffff !important' : 'text.secondary',
                  bgcolor: selectedDuration === 1 ? '#4f46e5 !important' : 'transparent',
                }}
              >
                1 Year
              </ToggleButton>
              <ToggleButton
                value={2}
                sx={{
                  px: { xs: 1.5, sm: 3 },
                  py: { xs: 0.8, sm: 1 },
                  fontWeight: 800,
                  fontSize: { xs: '0.75rem', sm: '0.92rem' },
                  borderRadius: '12px !important',
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  color: selectedDuration === 2 ? '#ffffff !important' : 'text.secondary',
                  bgcolor: selectedDuration === 2 ? '#4f46e5 !important' : 'transparent',
                }}
              >
                2 Years <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' }, ml: 0.5 }}>(Save More)</Box>
              </ToggleButton>
              <ToggleButton
                value={5}
                sx={{
                  px: { xs: 1.5, sm: 3 },
                  py: { xs: 0.8, sm: 1 },
                  fontWeight: 800,
                  fontSize: { xs: '0.75rem', sm: '0.92rem' },
                  borderRadius: '12px !important',
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  color: selectedDuration === 5 ? '#ffffff !important' : 'text.secondary',
                  bgcolor: selectedDuration === 5 ? '#4f46e5 !important' : 'transparent',
                }}
              >
                5 Years <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' }, ml: 0.5 }}>(Best Value)</Box>
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>

        {/* Pricing Cards Grid */}
        <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch" sx={{ mb: { xs: 6, md: 10 } }}>
          {pricingData.map((plan) => {
            const currentPrice = plan.prices[selectedDuration];
            const currentSavings = plan.savings[selectedDuration];

            return (
              <Grid item xs={12} md={4} key={plan.id}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: { xs: 4, sm: 6 },
                    p: { xs: 0.5, sm: 1.5 },
                    position: 'relative',
                    bgcolor: isDark
                      ? plan.popular
                        ? 'rgba(56, 189, 248, 0.06)'
                        : 'rgba(255,255,255,0.03)'
                      : '#ffffff',
                    border: '2px solid',
                    borderColor: plan.popular
                      ? '#38bdf8'
                      : isDark
                      ? 'rgba(255,255,255,0.08)'
                      : 'rgba(0,0,0,0.08)',
                    boxShadow: plan.popular
                      ? isDark
                        ? '0 20px 40px -10px rgba(56,189,248,0.25)'
                        : '0 20px 40px -10px rgba(56,189,248,0.15)'
                      : 'none',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: { md: 'translateY(-6px)' },
                    },
                  }}
                >
                  <CardContent sx={{ p: { xs: 2, sm: 3 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 3,
                          bgcolor: 'rgba(255,255,255,0.05)',
                          display: 'inline-flex',
                          flexShrink: 0,
                        }}
                      >
                        {plan.icon}
                      </Box>
                      <Box>
                        <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: '-0.01em', fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.5rem' } }}>
                          {plan.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ fontSize: { xs: '0.72rem', sm: '0.75rem' } }}>
                          {plan.subtitle}
                        </Typography>
                      </Box>
                    </Stack>

                    <Typography variant="body2" color="text.secondary" sx={{ minHeight: { sm: 40 }, my: 1.5, fontSize: { xs: '0.82rem', sm: '0.88rem' } }}>
                      {plan.description}
                    </Typography>

                    {/* Price Block */}
                    <Box sx={{ mb: 2.5, p: { xs: 1.5, sm: 2 }, borderRadius: 4, bgcolor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' }}>
                      <Stack direction="row" alignItems="baseline" justifyContent="space-between" flexWrap="wrap" gap={0.5}>
                        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.8 }}>
                          <Typography variant="h3" fontWeight={900} sx={{ letterSpacing: '-0.03em', color: plan.accentColor, fontSize: { xs: '1.85rem', sm: '2.4rem', md: '3rem' } }}>
                            ₹{currentPrice}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem' } }}>
                            / {selectedDuration} {selectedDuration === 1 ? 'Year' : 'Years'}
                          </Typography>
                        </Box>
                        {currentSavings && (
                          <Chip
                            label={currentSavings}
                            size="small"
                            sx={{
                              fontWeight: 800,
                              fontSize: '0.68rem',
                              bgcolor: 'rgba(16, 185, 129, 0.15)',
                              color: '#10b981',
                            }}
                          />
                        )}
                      </Stack>
                    </Box>

                    {/* Feature List */}
                    <Stack spacing={1.5} sx={{ mb: 3, flex: 1 }}>
                      {plan.features.map((feat) => (
                        <Stack direction="row" spacing={1.2} alignItems="center" key={feat}>
                          <CheckIcon sx={{ color: '#10b981', fontSize: 18, flexShrink: 0 }} />
                          <Typography variant="body2" fontWeight={500} sx={{ fontSize: { xs: '0.8rem', sm: '0.86rem' } }}>
                            {feat}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    <Button
                      component={RouterLink}
                      to={plan.to}
                      variant="contained"
                      size="large"
                      fullWidth
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        py: 1.3,
                        borderRadius: 8,
                        fontWeight: 800,
                        fontSize: { xs: '0.88rem', sm: '1rem' },
                        textTransform: 'none',
                        background: plan.popular
                          ? 'linear-gradient(45deg, #0284c7, #38bdf8)'
                          : 'linear-gradient(45deg, #4f46e5, #ec4899)',
                        boxShadow: '0 8px 25px -5px rgba(79,70,229,0.4)',
                      }}
                    >
                      {plan.ctaText}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* FULL PRICING MATRIX TABLE */}
        <Box sx={{ mb: { xs: 6, md: 10 } }}>
          <Typography variant="h4" fontWeight={900} textAlign="center" gutterBottom sx={{ mb: 3, letterSpacing: '-0.02em', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.1rem' } }}>
            Complete Pricing Matrix Breakdown
          </Typography>
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: { xs: 4, sm: 6 },
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              overflowX: 'auto',
            }}
          >
            <Table sx={{ minWidth: 620 }}>
              <TableHead sx={{ bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 800, fontSize: { xs: '0.8rem', sm: '0.95rem' } }}>Project Format</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 800, fontSize: { xs: '0.8rem', sm: '0.95rem' } }}>1 Year Plan</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 800, fontSize: { xs: '0.8rem', sm: '0.95rem' } }}>2 Years Plan</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 800, fontSize: { xs: '0.8rem', sm: '0.95rem' } }}>5 Years Plan</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 800, fontSize: { xs: '0.8rem', sm: '0.95rem' } }}>Best Value Savings</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pricingData.map((p) => (
                  <TableRow key={p.id} hover>
                    <TableCell sx={{ fontWeight: 800, py: 2 }}>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        {p.icon}
                        <Box>
                          <Typography variant="subtitle2" fontWeight={800} sx={{ fontSize: { xs: '0.82rem', sm: '0.92rem' } }}>
                            {p.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>
                            {p.subtitle}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="subtitle1" fontWeight={900} sx={{ fontSize: { xs: '0.88rem', sm: '1rem' } }}>
                        ₹{p.prices[1]}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="subtitle1" fontWeight={900} sx={{ fontSize: { xs: '0.88rem', sm: '1rem' } }}>
                        ₹{p.prices[2]}
                      </Typography>
                      {p.savings[2] && (
                        <Chip label={p.savings[2]} size="small" sx={{ height: 18, fontSize: '0.65rem', fontWeight: 800, bgcolor: 'rgba(16,185,129,0.15)', color: '#10b981' }} />
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="subtitle1" fontWeight={900} sx={{ color: p.accentColor, fontSize: { xs: '0.88rem', sm: '1rem' } }}>
                        ₹{p.prices[5]}
                      </Typography>
                      {p.savings[5] && (
                        <Chip label={p.savings[5]} size="small" sx={{ height: 18, fontSize: '0.65rem', fontWeight: 800, bgcolor: 'rgba(16,185,129,0.15)', color: '#10b981' }} />
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label="Up to 33% OFF"
                        size="small"
                        color="secondary"
                        sx={{ fontWeight: 800, fontSize: { xs: '0.65rem', sm: '0.75rem' } }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        {/* Security & Guarantee Trust Bar */}
        <Box
          sx={{
            textAlign: 'center',
            p: { xs: 2.5, sm: 4 },
            borderRadius: { xs: 4, sm: 5 },
            bgcolor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
            mb: { xs: 6, md: 10 },
          }}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 2, sm: 4 }} justifyContent="center" alignItems="center">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <SecurityIcon sx={{ color: '#4f46e5' }} />
              <Typography variant="body2" fontWeight={700} sx={{ fontSize: { xs: '0.8rem', sm: '0.88rem' } }}>
                256-bit Encrypted Razorpay Checkout
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <StarIcon sx={{ color: '#f59e0b' }} />
              <Typography variant="body2" fontWeight={700} sx={{ fontSize: { xs: '0.8rem', sm: '0.88rem' } }}>
                Try Free Preview Before Buying
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* FAQ Accordion */}
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          <Typography variant="h4" fontWeight={900} textAlign="center" gutterBottom sx={{ mb: 3, letterSpacing: '-0.02em', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.1rem' } }}>
            Frequently Asked Questions
          </Typography>
          <Stack spacing={1.5}>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                elevation={0}
                sx={{
                  borderRadius: '16px !important',
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  '&::before': { display: 'none' },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: { xs: '0.88rem', sm: '1rem' } }}>
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: { xs: '0.82rem', sm: '0.88rem' } }}>
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
