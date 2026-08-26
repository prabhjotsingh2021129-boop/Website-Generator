import { useState } from 'react';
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
  useTheme,
  Tab,
  Tabs,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SpeedIcon from '@mui/icons-material/Speed';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import TelegramIcon from '@mui/icons-material/Telegram';
import CodeIcon from '@mui/icons-material/Code';
import SearchIcon from '@mui/icons-material/Search';
import PaletteIcon from '@mui/icons-material/Palette';
import SecurityIcon from '@mui/icons-material/Security';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DevicesIcon from '@mui/icons-material/Devices';
import { usePageSeo } from '@/hooks/usePageSeo';

export function FeaturesPage() {
  usePageSeo({
    title: 'Features - AI Website Builder, Templates, SEO & Chatbot',
    description:
      'Explore SiteGenPro features including instant generation, multi-format templates, mobile-optimized designs, Telegram chatbot creation, and clean source code export.',
    path: '/features',
    keywords:
      'website builder features, telegram chatbot website builder, seo ready templates, source code export website',
  });

  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [activeTab, setActiveTab] = useState(0);

  const featureCategories = [
    {
      title: 'Builder & Templates',
      features: [
        {
          icon: <SpeedIcon fontSize="large" sx={{ color: '#6366f1' }} />,
          title: '30-Second Generation',
          description: 'Input business details and instantly generate fully styled, ready-to-publish digital assets.',
          badge: 'High Speed',
        },
        {
          icon: <DevicesIcon fontSize="large" sx={{ color: '#ec4899' }} />,
          title: 'Multi-Format Support',
          description: 'Choose between Digital Business Cards, Mini Sites, and Full Multi-Page Websites for any vertical.',
          badge: 'Flexible',
        },
        {
          icon: <PaletteIcon fontSize="large" sx={{ color: '#8b5cf6' }} />,
          title: 'Dynamic Theme Engine',
          description: 'Customize colors, typography, layout variants, and section visibility with live real-time preview.',
          badge: 'Customizable',
        },
        {
          icon: <SmartphoneIcon fontSize="large" sx={{ color: '#10b981' }} />,
          title: 'Pixel-Perfect Responsive',
          description: 'Every generated template is rigorously optimized for mobile screens, tablets, and desktop displays.',
          badge: 'Mobile-First',
        },
      ],
    },
    {
      title: 'AI & Automation',
      features: [
        {
          icon: <TelegramIcon fontSize="large" sx={{ color: '#0088cc' }} />,
          title: 'Telegram & WhatsApp Bots',
          description: 'Create website previews directly inside chat apps by answering simple conversational questions.',
          badge: 'Chat Builder',
        },
        {
          icon: <AutoAwesomeIcon fontSize="large" sx={{ color: '#f59e0b' }} />,
          title: 'AI Business Copywriting',
          description: 'Auto-populate catchy business descriptions, service highlights, taglines, and FAQs in seconds.',
          badge: 'AI Powered',
        },
        {
          icon: <SearchIcon fontSize="large" sx={{ color: '#3b82f6' }} />,
          title: 'Local SEO & Schema.org',
          description: 'Generated sites include structured microdata tags (JSON-LD) for instant local Google indexing.',
          badge: 'SEO Ready',
        },
        {
          icon: <SecurityIcon fontSize="large" sx={{ color: '#ef4444' }} />,
          title: 'OTP Authentication',
          description: 'Seamless passwordless email login using secure OTP verification powered by Resend & Firebase.',
          badge: 'Secure',
        },
      ],
    },
    {
      title: 'Export & Delivery',
      features: [
        {
          icon: <CloudDownloadIcon fontSize="large" sx={{ color: '#14b8a6' }} />,
          title: 'Clean Source Code Export',
          description: 'Download complete Vite + React + TypeScript source code with zero vendor lock-in.',
          badge: 'Clean Code',
        },
        {
          icon: <CodeIcon fontSize="large" sx={{ color: '#a855f7' }} />,
          title: '90-Day Project Access',
          description: 'Re-download, update, and re-generate your project source code anytime within 90 days.',
          badge: 'Entitlement',
        },
      ],
    },
  ];

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
            label="Next-Gen Website Engine"
            sx={{
              mb: 2,
              px: 1.5,
              py: 0.5,
              fontWeight: 700,
              bgcolor: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)',
              color: isDark ? '#a5b4fc' : '#4f46e5',
              border: '1px solid',
              borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.2)',
            }}
          />
          <Typography
            variant="h2"
            fontWeight={900}
            gutterBottom
            sx={{
              fontSize: { xs: '2.2rem', sm: '3rem', md: '3.75rem' },
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Powerful Features for{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Local Businesses & Agencies
            </Box>
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 720, mx: 'auto', fontWeight: 400, fontSize: { xs: '1rem', sm: '1.2rem' } }}
          >
            Everything you need to generate, customize, preview, and download production-ready websites in under a minute.
          </Typography>
        </Box>

        {/* Feature Category Tabs */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
          <Tabs
            value={activeTab}
            onChange={(_, val) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              bgcolor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
              p: 0.75,
              borderRadius: 4,
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
              '& .MuiTabs-indicator': {
                bgcolor: '#4f46e5',
                height: '100%',
                borderRadius: 3,
                zIndex: 0,
              },
            }}
          >
            {featureCategories.map((cat, idx) => (
              <Tab
                key={cat.title}
                label={cat.title}
                sx={{
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  zIndex: 1,
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  color: activeTab === idx ? '#fff !important' : 'text.secondary',
                  transition: 'all 0.2s ease',
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Feature Grid */}
        <Grid container spacing={3.5} sx={{ mb: 10 }}>
          {featureCategories[activeTab].features.map((item) => (
            <Grid item xs={12} sm={6} md={6} key={item.title}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  p: 1.5,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
                  transition: 'transform 0.3s ease, border-color 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: '#4f46e5',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 3,
                        bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(79,70,229,0.06)',
                        display: 'inline-flex',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                      }}
                    />
                  </Stack>
                  <Typography variant="h5" fontWeight={800} gutterBottom sx={{ letterSpacing: '-0.01em' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Feature Comparison Checklist Banner */}
        <Box
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 6,
            bgcolor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(79,70,229,0.03)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(79,70,229,0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h4" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.02em' }}>
                Why choose SiteGen Pro over generic builders?
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
                Traditional site builders force complex drag-and-drop editors on non-technical users. SiteGen Pro generates complete, tailored codebases optimized for specific local business categories.
              </Typography>
              <Grid container spacing={2}>
                {[
                  'Zero drag-and-drop complexity',
                  'Instant ZIP download with full source code',
                  'Telegram & WhatsApp bot integration',
                  'No recurring hosting lock-ins',
                  'SEO and mobile optimized out-of-the-box',
                  'Integrated payment gateways (Razorpay)',
                ].map((point) => (
                  <Grid item xs={12} sm={6} key={point}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <CheckCircleOutlineIcon sx={{ color: '#10b981', fontSize: 20 }} />
                      <Typography variant="body2" fontWeight={600}>
                        {point}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            <Grid item xs={12} md={5} sx={{ textAlign: 'center' }}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(0,0,0,0.4)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  boxShadow: '0 20px 40px -15px rgba(0,0,0,0.1)',
                }}
              >
                <Typography variant="h5" fontWeight={800} gutterBottom>
                  Start Building Now
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Create your first website preview in under 30 seconds. No registration required to preview.
                </Typography>
                <Button
                  component={RouterLink}
                  to="/create-project"
                  variant="contained"
                  size="large"
                  fullWidth
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    py: 1.5,
                    borderRadius: 8,
                    fontWeight: 800,
                    fontSize: '1rem',
                    background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                    boxShadow: '0 8px 25px -5px rgba(79,70,229,0.5)',
                  }}
                >
                  Create New Project
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
