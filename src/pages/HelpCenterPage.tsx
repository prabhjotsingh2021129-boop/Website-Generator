import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Stack,
  Chip,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import TelegramIcon from '@mui/icons-material/Telegram';
import PaymentIcon from '@mui/icons-material/Payment';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { Link as RouterLink } from 'react-router-dom';

export function HelpCenterPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [query, setQuery] = useState('');

  const categories = [
    {
      icon: <RocketLaunchIcon sx={{ color: '#4f46e5' }} />,
      title: 'Getting Started',
      desc: 'Learn how to generate site previews in 30 seconds.',
    },
    {
      icon: <TelegramIcon sx={{ color: '#0088cc' }} />,
      title: 'Telegram & WhatsApp Bots',
      desc: 'How to build sites conversationally over chat.',
    },
    {
      icon: <PaymentIcon sx={{ color: '#ec4899' }} />,
      title: 'Payments & Passes',
      desc: 'Understanding Razorpay transactions & project access.',
    },
    {
      icon: <CloudDownloadIcon sx={{ color: '#10b981' }} />,
      title: 'Export & Hosting',
      desc: 'Deploying your downloaded ZIP on Vercel, Netlify, or Hostinger.',
    },
  ];

  const articles = [
    {
      cat: 'Getting Started',
      title: 'How do I generate a website for my local business?',
      content:
        'Navigate to the Home page or Create Project page, select your business vertical (e.g. Doctor, Chemist, Beauty Salon), enter your business name, contact details, services, and color preferences, then view the live preview instantly.',
    },
    {
      cat: 'Export & Hosting',
      title: 'How do I run the downloaded ZIP code locally or deploy to Vercel?',
      content:
        'Extract the downloaded ZIP archive. Open your terminal in the extracted folder and run "npm install", then "npm run dev" to test locally. To publish live on Vercel or Netlify, simply push the code to GitHub or drag the build folder into the Vercel dashboard.',
    },
    {
      cat: 'Telegram & WhatsApp Bots',
      title: 'How do I use the Telegram bot to build sites?',
      content:
        'Open Telegram and message @LocalBizSiteBot. Answer the automated prompts for business type, owner name, phone number, and city. The bot will send you a unique live preview link instantly.',
    },
    {
      cat: 'Payments & Passes',
      title: 'Can I re-download my site after modifying the details?',
      content:
        'Yes! Your Single Project Pass includes 90 days of active entitlement. You can return to your dashboard ("My Projects"), edit the business form, re-generate, and download updated ZIP files as many times as you like.',
    },
  ];

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.content.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Hero & Search */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="h2"
            fontWeight={900}
            gutterBottom
            sx={{
              fontSize: { xs: '2.2rem', sm: '3rem', md: '3.75rem' },
              letterSpacing: '-0.03em',
            }}
          >
            How Can We Help You?
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: 'auto', mb: 4, fontWeight: 400 }}
          >
            Search our knowledge base or browse help topics below.
          </Typography>

          <Box sx={{ maxWidth: 640, mx: 'auto' }}>
            <TextField
              fullWidth
              placeholder="Search for answers, guides, or troubleshooting..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 8,
                  py: 0.5,
                  px: 1,
                  bgcolor: isDark ? 'rgba(255,255,255,0.05)' : '#ffffff',
                  boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                },
              }}
            />
          </Box>
        </Box>

        {/* Categories */}
        <Grid container spacing={3} sx={{ mb: 8 }}>
          {categories.map((cat) => (
            <Grid item xs={12} sm={6} md={3} key={cat.title}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  p: 1.5,
                  borderRadius: 5,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <CardContent>
                  <Box sx={{ p: 1.5, borderRadius: 3, bgcolor: 'rgba(0,0,0,0.03)', display: 'inline-flex', mb: 2 }}>
                    {cat.icon}
                  </Box>
                  <Typography variant="h6" fontWeight={800} gutterBottom>
                    {cat.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {cat.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Articles List */}
        <Box sx={{ maxWidth: 840, mx: 'auto', mb: 10 }}>
          <Typography variant="h4" fontWeight={900} gutterBottom sx={{ mb: 4, letterSpacing: '-0.02em' }}>
            Frequently Asked Help Articles
          </Typography>
          <Stack spacing={2}>
            {filteredArticles.map((art, idx) => (
              <Accordion
                key={idx}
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
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Chip label={art.cat} size="small" sx={{ fontWeight: 700, fontSize: '0.75rem' }} />
                    <Typography variant="subtitle1" fontWeight={700}>
                      {art.title}
                    </Typography>
                  </Stack>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                    {art.content}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
        </Box>

        {/* Contact CTA */}
        <Box
          sx={{
            textAlign: 'center',
            p: 5,
            borderRadius: 6,
            bgcolor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(79,70,229,0.03)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(79,70,229,0.15)',
          }}
        >
          <SupportAgentIcon sx={{ fontSize: 44, color: '#4f46e5', mb: 2 }} />
          <Typography variant="h5" fontWeight={800} gutterBottom>
            Still Have Questions?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Our customer support specialists are ready to help you set up your website.
          </Typography>
          <Button
            component={RouterLink}
            to="/contact"
            variant="contained"
            size="large"
            sx={{
              borderRadius: 8,
              px: 4,
              py: 1.5,
              fontWeight: 800,
              background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
            }}
          >
            Contact Support Team
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
