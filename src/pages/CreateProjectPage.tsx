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
  useTheme,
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
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 70px)',
        py: { xs: 3, sm: 5, md: 7 },
        px: { xs: 2, sm: 3 },
        background: isDark
          ? 'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.12), transparent 50%), radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.08), transparent 50%), #070a13'
          : 'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.08), transparent 50%), radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.05), transparent 50%), #f8fafc',
        color: isDark ? '#ffffff' : '#0f172a',
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      <Container maxWidth="lg">
        {/* TOP HEADER SECTION */}
        <Box
          sx={{
            textAlign: 'center',
            maxWidth: 800,
            mx: 'auto',
            mb: { xs: 3, sm: 5, md: 6 },
          }}
        >
          {/* Top Glowing Tag */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.8,
              bgcolor: isDark ? 'rgba(99, 102, 241, 0.14)' : 'rgba(99, 102, 241, 0.08)',
              border: isDark ? '1px solid rgba(99, 102, 241, 0.35)' : '1px solid rgba(99, 102, 241, 0.25)',
              color: isDark ? '#a5b4fc' : '#4f46e5',
              px: { xs: 1.5, sm: 2 },
              py: 0.6,
              borderRadius: '999px',
              fontSize: { xs: '0.68rem', sm: '0.78rem' },
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: { xs: 2, md: 2.5 },
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)',
            }}
          >
            <AutoAwesomeIcon sx={{ fontSize: { xs: 14, sm: 16 }, color: '#818cf8' }} />
            CHOOSE YOUR DIGITAL PROJECT TYPE
          </Box>

          {/* Headline */}
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.65rem', sm: '2.4rem', md: '3.2rem' },
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              mb: { xs: 1.5, md: 2 },
              background: isDark
                ? 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%)'
                : 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            What would you like to create today?
          </Typography>

          <Typography
            sx={{
              color: isDark ? '#94a3b8' : '#475569',
              fontSize: { xs: '0.88rem', sm: '1rem', md: '1.1rem' },
              lineHeight: 1.6,
              maxWidth: 640,
              mx: 'auto',
            }}
          >
            Select a project layout tailored for your business needs. Launch in seconds with customizable themes, live preview, and instant sharing options.
          </Typography>

          {/* Quick Metrics Bar (Scrollable on mobile) */}
          <Box
            sx={{
              display: 'flex',
              flexWrap: { xs: 'nowrap', sm: 'wrap' },
              justifyContent: { xs: 'flex-start', sm: 'center' },
              gap: { xs: 1, sm: 2 },
              mt: { xs: 2.5, sm: 3.5 },
              pt: { xs: 2, sm: 3 },
              pb: { xs: 1, sm: 0 },
              borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
              overflowX: 'auto',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {METRICS.map((metric, idx) => (
              <Box
                key={idx}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.8,
                  bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                  border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
                  boxShadow: isDark ? 'none' : '0 2px 10px rgba(0, 0, 0, 0.03)',
                  borderRadius: '999px',
                  px: { xs: 1.5, sm: 2 },
                  py: 0.5,
                  flexShrink: 0,
                }}
              >
                {metric.icon}
                <Typography sx={{ fontSize: { xs: '0.72rem', sm: '0.78rem' }, fontWeight: 600, color: isDark ? '#cbd5e1' : '#334155', whiteSpace: 'nowrap' }}>
                  {metric.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* 3 PROJECT OPTIONS CARDS GRID */}
        <Grid container spacing={{ xs: 2.5, md: 3.5 }} sx={{ mb: { xs: 4, md: 6 } }}>
          {projectOptions.map((option) => (
            <Grid item xs={12} md={4} key={option.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: { xs: '20px', sm: '24px' },
                  bgcolor: isDark ? 'rgba(15, 23, 42, 0.65)' : '#ffffff',
                  backdropFilter: isDark ? 'blur(16px)' : 'none',
                  border: isDark ? `1px solid ${option.borderColor}` : '1px solid rgba(0, 0, 0, 0.08)',
                  overflow: 'hidden',
                  position: 'relative',
                  boxShadow: isDark
                    ? `0 20px 40px -15px ${option.bgGlow}`
                    : '0 10px 30px -5px rgba(0, 0, 0, 0.06)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: { md: 'translateY(-8px)' },
                    borderColor: isDark ? '#ffffff' : option.borderColor,
                    boxShadow: isDark
                      ? `0 30px 60px -12px ${option.bgGlow}`
                      : `0 20px 40px -10px ${option.bgGlow}`,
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
                    p: { xs: 2, sm: 3 },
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
                      width: { xs: 50, sm: 60 },
                      height: { xs: 50, sm: 60 },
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
                      fontSize: { xs: '0.64rem', sm: '0.68rem' },
                      letterSpacing: '0.06em',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    }}
                  />
                </Box>

                {/* Card Main Body */}
                <Box sx={{ p: { xs: 2.5, sm: 3.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  {/* Subtitle */}
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: isDark ? '#a5b4fc' : '#4f46e5',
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
                      color: isDark ? '#ffffff' : '#0f172a',
                      mb: 1.5,
                      fontSize: { xs: '1.25rem', sm: '1.4rem' },
                    }}
                  >
                    {option.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    sx={{
                      color: isDark ? '#94a3b8' : '#475569',
                      fontSize: { xs: '0.84rem', sm: '0.88rem' },
                      lineHeight: 1.6,
                      mb: 2.5,
                    }}
                  >
                    {option.description}
                  </Typography>

                  {/* Feature Chips */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 2.5 }}>
                    {option.features.map((feat, fIdx) => (
                      <Box
                        key={fIdx}
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.6,
                          bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(79, 70, 229, 0.06)',
                          border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(79, 70, 229, 0.15)',
                          borderRadius: '8px',
                          px: 1.2,
                          py: 0.4,
                          fontSize: { xs: '0.7rem', sm: '0.74rem' },
                          fontWeight: 600,
                          color: isDark ? '#e2e8f0' : '#4338ca',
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
                      bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#f8fafc',
                      border: isDark ? '1px dashed rgba(255, 255, 255, 0.12)' : '1px dashed rgba(0, 0, 0, 0.12)',
                      mb: 2.5,
                    }}
                  >
                    <Typography sx={{ fontSize: '0.7rem', color: isDark ? '#64748b' : '#64748b', fontWeight: 600 }}>
                      BEST FOR:
                    </Typography>
                    <Typography sx={{ fontSize: { xs: '0.75rem', sm: '0.78rem' }, color: isDark ? '#cbd5e1' : '#334155', fontWeight: 500, mt: 0.2 }}>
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
                      py: 1.2,
                      borderRadius: '14px',
                      fontWeight: 700,
                      fontSize: { xs: '0.85rem', sm: '0.92rem' },
                      textTransform: 'none',
                      background: option.accentGradient,
                      color: '#ffffff',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Build {option.title}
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
            p: { xs: 2.5, sm: 4 },
            borderRadius: { xs: '20px', sm: '24px' },
            bgcolor: isDark ? 'rgba(15, 23, 42, 0.5)' : '#ffffff',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: isDark ? 'none' : '0 10px 30px rgba(0, 0, 0, 0.05)',
            backdropFilter: isDark ? 'blur(16px)' : 'none',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <HelpOutlineIcon sx={{ color: isDark ? '#818cf8' : '#4f46e5', fontSize: { xs: 22, sm: 26 } }} />
            <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#ffffff' : '#0f172a', fontSize: { xs: '1rem', sm: '1.25rem' } }}>
              Which option is right for your business?
            </Typography>
          </Box>

          <Grid container spacing={{ xs: 2, md: 3 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ borderLeft: '3px solid #a855f7', pl: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: { xs: '0.85rem', sm: '0.92rem' }, color: isDark ? '#ffffff' : '#0f172a', mb: 0.5 }}>
                  Choose Digital Business Card if:
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.8rem', sm: '0.84rem' }, color: isDark ? '#94a3b8' : '#475569', lineHeight: 1.5 }}>
                  You want an ultra-fast, single vCard link for networking, NFC tapping, or social bio links with quick call/WhatsApp buttons.
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ borderLeft: '3px solid #38bdf8', pl: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: { xs: '0.85rem', sm: '0.92rem' }, color: isDark ? '#ffffff' : '#0f172a', mb: 0.5 }}>
                  Choose Mini Website if:
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.8rem', sm: '0.84rem' }, color: isDark ? '#94a3b8' : '#475569', lineHeight: 1.5 }}>
                  You need a complete 1-page business showcase featuring your services grid, embedded Google Map, bank details with UPI QR, and lead quote form.
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ borderLeft: '3px solid #f43f5e', pl: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: { xs: '0.85rem', sm: '0.92rem' }, color: isDark ? '#ffffff' : '#0f172a', mb: 0.5 }}>
                  Choose Full Website if:
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.8rem', sm: '0.84rem' }, color: isDark ? '#94a3b8' : '#475569', lineHeight: 1.5 }}>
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
