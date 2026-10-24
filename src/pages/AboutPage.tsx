import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Chip,
  useTheme,
  Button,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import SpeedIcon from '@mui/icons-material/Speed';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import StorefrontIcon from '@mui/icons-material/Storefront';
import SecurityIcon from '@mui/icons-material/Security';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { usePageSeo } from '@/hooks/usePageSeo';

export function AboutPage() {
  usePageSeo({
    title: 'About - SiteGenPro',
    description:
      'Learn about SiteGenPro and how we help creators, freelancers, and local businesses launch digital business cards, mini sites, and websites quickly.',
    path: '/about',
    keywords:
      'about sitegenpro, local business website platform, no code website creator india',
  });

  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const stats = [
    { label: 'Websites Generated', value: '10,000+' },
    { label: 'Local Vertical Templates', value: '12+' },
    { label: 'Average Generation Time', value: '< 30s' },
    { label: 'Uptime SLA', value: '99.98%' },
  ];

  const values = [
    {
      icon: <SpeedIcon fontSize="large" sx={{ color: '#4f46e5' }} />,
      title: 'Speed & Simplicity',
      desc: 'We eliminate complex site-builder learning curves. Get a professional business website in seconds.',
    },
    {
      icon: <StorefrontIcon fontSize="large" sx={{ color: '#ec4899' }} />,
      title: 'Local Business First',
      desc: 'Our layouts and forms are custom-tailored to specific local service categories like doctors, chemists, and stores.',
    },
    {
      icon: <AutoAwesomeIcon fontSize="large" sx={{ color: '#10b981' }} />,
      title: 'Simple Hosted Publishing',
      desc: 'Publish a live business profile and manage your content without handling code or deployment.',
    },
    {
      icon: <SecurityIcon fontSize="large" sx={{ color: '#f59e0b' }} />,
      title: 'Security & Trust',
      desc: 'Built with enterprise security, passwordless Firebase OTP authentication, and Razorpay verified payments.',
    },
  ];

  const techStack = [
    'React 18',
    'Vite 5',
    'TypeScript',
    'Material-UI',
    'Node.js & Express',
    'MongoDB',
    'Firebase Auth',
    'Razorpay API',
    'Resend API',
    'Telegram Bot API',
  ];

  return (
    <Box sx={{ py: { xs: 4, sm: 6, md: 10 }, bgcolor: 'background.default', overflowX: 'hidden' }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        {/* Hero */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, sm: 6, md: 8 } }}>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
            label="About SiteGen Pro"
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
              fontSize: { xs: '1.75rem', sm: '2.6rem', md: '3.75rem' },
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
            }}
          >
            Empowering Local Businesses to{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Thrive Online
            </Box>
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 740, mx: 'auto', fontWeight: 400, fontSize: { xs: '0.88rem', sm: '1.05rem', md: '1.2rem' } }}
          >
            We built SiteGen Pro to bridge the gap between traditional expensive web development and non-technical business owners.
          </Typography>
        </Box>

        {/* Stats Grid */}
        <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: { xs: 6, md: 10 } }}>
          {stats.map((stat) => (
            <Grid item xs={6} md={3} key={stat.label}>
              <Box
                sx={{
                  p: { xs: 2, sm: 3 },
                  borderRadius: { xs: 4, sm: 5 },
                  textAlign: 'center',
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
                }}
              >
                <Typography
                  variant="h3"
                  fontWeight={900}
                  sx={{
                    background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: { xs: '1.5rem', sm: '2.2rem', md: '3rem' },
                    mb: 0.5,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ fontSize: { xs: '0.72rem', sm: '0.86rem' } }}>
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Core Values */}
        <Typography variant="h4" fontWeight={900} textAlign="center" gutterBottom sx={{ mb: { xs: 3, sm: 6 }, letterSpacing: '-0.02em', fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.1rem' } }}>
          Our Core Principles
        </Typography>
        <Grid container spacing={{ xs: 2.5, sm: 4 }} sx={{ mb: { xs: 6, md: 10 } }}>
          {values.map((v) => (
            <Grid item xs={12} sm={6} key={v.title}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  p: { xs: 0.5, sm: 2 },
                  borderRadius: { xs: 4, sm: 5 },
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                  <Box sx={{ mb: 1.5 }}>{v.icon}</Box>
                  <Typography variant="h5" fontWeight={800} gutterBottom sx={{ fontSize: { xs: '1.15rem', sm: '1.35rem' } }}>
                    {v.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: { xs: '0.84rem', sm: '0.95rem' } }}>
                    {v.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Modern Tech Stack */}
        <Box
          sx={{
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: { xs: 4, sm: 6 },
            bgcolor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(79,70,229,0.03)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(79,70,229,0.15)',
            textAlign: 'center',
            mb: { xs: 6, md: 10 },
          }}
        >
          <Typography variant="h4" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.02em', fontSize: { xs: '1.35rem', sm: '1.8rem', md: '2.1rem' } }}>
            Built on Cutting-Edge Technology
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mb: 3, fontSize: { xs: '0.84rem', sm: '0.95rem' } }}>
            SiteGen Pro utilizes modern industry standard tools to deliver blazing fast performance, maximum security, and robust scalability.
          </Typography>
          <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" gap={1}>
            {techStack.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                sx={{
                  px: { xs: 1, sm: 2 },
                  py: { xs: 1.5, sm: 2 },
                  borderRadius: 4,
                  fontWeight: 700,
                  fontSize: { xs: '0.78rem', sm: '0.9rem' },
                  bgcolor: isDark ? 'rgba(255,255,255,0.08)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
                }}
              />
            ))}
          </Stack>
        </Box>

        {/* CTA */}
        <Box sx={{ textAlign: 'center' }}>
          <Button
            component={RouterLink}
            to="/create-project"
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: { xs: 4, sm: 6 },
              py: { xs: 1.5, sm: 2 },
              width: { xs: '100%', sm: 'auto' },
              borderRadius: 8,
              fontWeight: 800,
              fontSize: { xs: '0.95rem', sm: '1.1rem' },
              textTransform: 'none',
              background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
            }}
          >
            Create Your First Site Free
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
