import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LanguageIcon from '@mui/icons-material/Language';
import LayersIcon from '@mui/icons-material/Layers';
import PaletteIcon from '@mui/icons-material/Palette';
import PaymentsIcon from '@mui/icons-material/Payments';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import {
  Box,
  Button,
  Card,
  Container,
  Grid,
  Chip,
  Typography,
  Paper,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const projectOptions = [
  {
    id: 'business-card',
    title: 'Digital Business Card',
    badgeText: '8 CUSTOM TEMPLATES',
    subtitle: 'NFC & QR Visiting Card',
    description:
      'Compact one-page digital profile with live contact saving, social media matrix, logo, and shareable QR code.',
    features: [
      'NFC & QR Code Ready',
      'One-Tap Save Contact',
      'Social Media Matrix',
      'Single-Line Action Pills',
    ],
    accentGradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
    bgGlow: 'rgba(168, 85, 247, 0.15)',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    icon: <CreditCardIcon sx={{ fontSize: 36, color: '#ffffff' }} />,
    to: '/templates/business-card',
    recommendedFor: 'Individual professionals, consultants, shop owners & sales leaders',
  },
  {
    id: 'mini-site',
    title: 'Mini Website',
    badgeText: '8 CUSTOM TEMPLATES',
    subtitle: 'Single-Page Business Profile',
    description:
      'High-converting single-page website with hero section, digital solutions grid, bank details with UPI QR, and quote form.',
    features: [
      'Single-Page Smooth Scroll',
      'Digital Solutions Grid',
      'Bank & UPI QR Code',
      'Get a Quote Lead Form',
    ],
    accentGradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 50%, #6366f1 100%)',
    bgGlow: 'rgba(56, 189, 248, 0.15)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    icon: <LanguageIcon sx={{ fontSize: 36, color: '#ffffff' }} />,
    to: '/templates/mini-site',
    recommendedFor: 'Local agencies, service providers, clinics, studios & restaurants',
  },
  {
    id: 'website',
    title: 'Full Website',
    badgeText: 'FULL BUILDER ACCESS',
    subtitle: 'Multi-Page Business Site',
    description:
      'Complete business website with richer section depth, multi-page layout options, and deep custom design tools.',
    features: [
      'Multi-Page Navigation',
      'Rich Section Content',
      'Full Custom Builder',
      'Advanced Branding',
    ],
    accentGradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 50%, #fb7185 100%)',
    bgGlow: 'rgba(244, 63, 94, 0.15)',
    borderColor: 'rgba(244, 63, 94, 0.35)',
    icon: <LayersIcon sx={{ fontSize: 36, color: '#ffffff' }} />,
    to: '/templates/website',
    recommendedFor: 'Established enterprises, multi-branch stores & corporate brands',
  },
];

const METRICS = [
  { icon: <FlashOnIcon sx={{ color: '#f59e0b', fontSize: 20 }} />, text: 'Instant 30-Second Setup' },
  { icon: <PaletteIcon sx={{ color: '#a855f7', fontSize: 20 }} />, text: '16+ High-End Templates' },
  { icon: <SmartphoneIcon sx={{ color: '#38bdf8', fontSize: 20 }} />, text: 'Mobile & Desktop Optimized' },
  { icon: <PaymentsIcon sx={{ color: '#10b981', fontSize: 20 }} />, text: 'Live Payment QR Integrated' },
];

export function CreateProjectPage() {
  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 70px)',
        py: { xs: 4, md: 7 },
        px: { xs: 2, sm: 3 },
        background:
          'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.12), transparent 50%), radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.08), transparent 50%), #070a13',
        color: '#ffffff',
      }}
    >
      <Container maxWidth="lg">
        {/* TOP HEADER SECTION */}
        <Box
          sx={{
            textAlign: 'center',
            maxWidth: 800,
            mx: 'auto',
            mb: { xs: 4, md: 6 },
          }}
        >
          {/* Top Glowing Tag */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.8,
              bgcolor: 'rgba(99, 102, 241, 0.14)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              color: '#a5b4fc',
              px: 2,
              py: 0.6,
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 2.5,
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)',
            }}
          >
            <AutoAwesomeIcon sx={{ fontSize: 16, color: '#818cf8' }} />
            CHOOSE YOUR DIGITAL PROJECT TYPE
          </Box>

          {/* Headline */}
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2rem', sm: '2.75rem', md: '3.2rem' },
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              mb: 2,
              background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            What would you like to create today?
          </Typography>

          <Typography
            sx={{
              color: '#94a3b8',
              fontSize: { xs: '0.95rem', md: '1.1rem' },
              lineHeight: 1.6,
            }}
          >
            Select a project layout tailored for your business needs. Launch in seconds with customizable themes, live preview, and instant sharing options.
          </Typography>

          {/* Quick Metrics Bar */}
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: { xs: 1.5, sm: 3 },
              mt: 3.5,
              pt: 3,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {METRICS.map((metric, idx) => (
              <Box
                key={idx}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  bgcolor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '999px',
                  px: 2,
                  py: 0.6,
                }}
              >
                {metric.icon}
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#cbd5e1' }}>
                  {metric.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* 3 PROJECT OPTIONS CARDS GRID */}
        <Grid container spacing={3.5} sx={{ mb: 6 }}>
          {projectOptions.map((option) => (
            <Grid item xs={12} md={4} key={option.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '24px',
                  bgcolor: 'rgba(15, 23, 42, 0.65)',
                  backdropFilter: 'blur(16px)',
                  border: `1px solid ${option.borderColor}`,
                  overflow: 'hidden',
                  position: 'relative',
                  boxShadow: `0 20px 40px -15px ${option.bgGlow}`,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    borderColor: '#ffffff',
                    boxShadow: `0 30px 60px -12px ${option.bgGlow}`,
                    '& .card-banner-icon': {
                      transform: 'scale(1.1) rotate(-3deg)',
                    },
                    '& .action-btn': {
                      background: option.accentGradient,
                      color: '#ffffff',
                    },
                  },
                }}
              >
                {/* Header Banner Graphic Area */}
                <Box
                  sx={{
                    p: 3,
                    position: 'relative',
                    background: option.accentGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box
                    className="card-banner-icon"
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '16px',
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(8px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'transform 0.3s ease',
                      boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
                    }}
                  >
                    {option.icon}
                  </Box>

                  <Chip
                    label={option.badgeText}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.95)',
                      color: '#0f172a',
                      fontWeight: 800,
                      fontSize: '0.68rem',
                      letterSpacing: '0.06em',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    }}
                  />
                </Box>

                {/* Card Main Body */}
                <Box sx={{ p: 3.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  {/* Subtitle */}
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#a5b4fc',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      mb: 0.5,
                    }}
                  >
                    {option.subtitle}
                  </Typography>

                  {/* Title */}
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      color: '#ffffff',
                      mb: 1.5,
                      fontSize: '1.4rem',
                    }}
                  >
                    {option.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    sx={{
                      color: '#94a3b8',
                      fontSize: '0.88rem',
                      lineHeight: 1.6,
                      mb: 3,
                    }}
                  >
                    {option.description}
                  </Typography>

                  {/* Feature Chips */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {option.features.map((feat, fIdx) => (
                      <Box
                        key={fIdx}
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.6,
                          bgcolor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px',
                          px: 1.2,
                          py: 0.4,
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: '#e2e8f0',
                        }}
                      >
                        <Box
                          sx={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            bgcolor: '#38bdf8',
                          }}
                        />
                        {feat}
                      </Box>
                    ))}
                  </Box>

                  {/* Spacer */}
                  <Box sx={{ flexGrow: 1 }} />

                  {/* Recommended For Box */}
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: '12px',
                      bgcolor: 'rgba(255, 255, 255, 0.03)',
                      border: '1px dashed rgba(255, 255, 255, 0.12)',
                      mb: 3,
                    }}
                  >
                    <Typography sx={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
                      BEST FOR:
                    </Typography>
                    <Typography sx={{ fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 500, mt: 0.2 }}>
                      {option.recommendedFor}
                    </Typography>
                  </Box>

                  {/* Action CTA Button */}
                  <Button
                    className="action-btn"
                    component={RouterLink}
                    to={option.to}
                    variant="contained"
                    fullWidth
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      py: 1.3,
                      borderRadius: '14px',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      textTransform: 'none',
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Create {option.title}
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* BOTTOM HELP / COMPARISON GUIDE */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: 'rgba(15, 23, 42, 0.5)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <HelpOutlineIcon sx={{ color: '#818cf8', fontSize: 26 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#ffffff' }}>
              Which option is right for your business?
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Box sx={{ borderLeft: '3px solid #a855f7', pl: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff', mb: 0.5 }}>
                  Choose Digital Business Card if:
                </Typography>
                <Typography sx={{ fontSize: '0.84rem', color: '#94a3b8', lineHeight: 1.5 }}>
                  You want an ultra-fast, single vCard link for networking, NFC tapping, or social bio links with quick call/WhatsApp buttons.
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ borderLeft: '3px solid #38bdf8', pl: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff', mb: 0.5 }}>
                  Choose Mini Website if:
                </Typography>
                <Typography sx={{ fontSize: '0.84rem', color: '#94a3b8', lineHeight: 1.5 }}>
                  You need a complete 1-page business showcase featuring your services grid, embedded Google Map, bank details with UPI QR, and lead quote form.
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ borderLeft: '3px solid #f43f5e', pl: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff', mb: 0.5 }}>
                  Choose Full Website if:
                </Typography>
                <Typography sx={{ fontSize: '0.84rem', color: '#94a3b8', lineHeight: 1.5 }}>
                  You are building a multi-page corporate presence requiring extensive custom sections, multi-category catalogs, and complete drag-and-drop builder depth.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
