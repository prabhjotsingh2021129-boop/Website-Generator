import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Chip,
  useTheme,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  InputAdornment,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import LanguageIcon from '@mui/icons-material/Language';
import LayersIcon from '@mui/icons-material/Layers';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import PaymentsIcon from '@mui/icons-material/Payments';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

export function DocumentationPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [activeTab, setActiveTab] = useState<'overview' | 'workflow' | 'plans' | 'dashboard' | 'sharing' | 'faqs'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const docSections = [
    {
      id: 'overview',
      stepNum: '01',
      title: 'Platform Overview & Project Formats',
      subtitle: 'Understand the three digital asset formats supported by SiteGen Pro.',
      icon: <LayersIcon sx={{ color: '#818cf8', fontSize: 24 }} />,
      content: (
        <Stack spacing={3.5}>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '1.05rem' }}>
            SiteGen Pro empowers local businesses, agencies, and professionals to build, host, and publish high-converting digital assets with instant live URLs.
          </Typography>

          <Grid container spacing={3}>
            {/* Format 1: Digital Business Card */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(135deg, rgba(168, 85, 247, 0.05) 0%, #ffffff 100%)',
                  border: '1.5px solid',
                  borderColor: isDark ? 'rgba(168, 85, 247, 0.3)' : 'rgba(168, 85, 247, 0.2)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: '#a855f7',
                    boxShadow: '0 12px 30px -10px rgba(168, 85, 247, 0.25)',
                  },
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      boxShadow: '0 8px 16px rgba(168, 85, 247, 0.3)',
                      flexShrink: 0,
                    }}
                  >
                    <CreditCardIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                      Digital Business Card
                    </Typography>
                    <Chip
                      label="business-card"
                      size="small"
                      sx={{ fontWeight: 800, fontSize: '0.68rem', mt: 0.5, bgcolor: 'rgba(168, 85, 247, 0.15)', color: '#a855f7', height: 20 }}
                    />
                  </Box>
                </Stack>

                <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.7, flex: 1, mb: 3 }}>
                  Compact mobile profile for NFC card tapping, instant VCF contact saving, social links, and QR code sharing.
                </Typography>

                <Stack spacing={1} sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: '#10b981', fontSize: 16 }} />
                    <Typography variant="caption" fontWeight={600}>One-Tap Save Contact (VCF)</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: '#10b981', fontSize: 16 }} />
                    <Typography variant="caption" fontWeight={600}>Shareable QR & Social Links</Typography>
                  </Stack>
                </Stack>

                <Button
                  component={RouterLink}
                  to="/templates/business-card"
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ borderRadius: 3, fontWeight: 700, borderColor: '#a855f7', color: '#a855f7' }}
                >
                  Explore Cards
                </Button>
              </Paper>
            </Grid>

            {/* Format 2: Mini Website */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(135deg, rgba(56, 189, 248, 0.05) 0%, #ffffff 100%)',
                  border: '1.5px solid',
                  borderColor: isDark ? 'rgba(56, 189, 248, 0.3)' : 'rgba(56, 189, 248, 0.2)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: '#38bdf8',
                    boxShadow: '0 12px 30px -10px rgba(56, 189, 248, 0.25)',
                  },
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #0284c7, #38bdf8)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      boxShadow: '0 8px 16px rgba(56, 189, 248, 0.3)',
                      flexShrink: 0,
                    }}
                  >
                    <LanguageIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                      Mini Website
                    </Typography>
                    <Chip
                      label="mini-site"
                      size="small"
                      sx={{ fontWeight: 800, fontSize: '0.68rem', mt: 0.5, bgcolor: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', height: 20 }}
                    />
                  </Box>
                </Stack>

                <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.7, flex: 1, mb: 3 }}>
                  Single-page smooth-scroll site featuring services catalog, bank/UPI payment QR code, and lead quote forms.
                </Typography>

                <Stack spacing={1} sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: '#10b981', fontSize: 16 }} />
                    <Typography variant="caption" fontWeight={600}>Services & Solutions Grid</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: '#10b981', fontSize: 16 }} />
                    <Typography variant="caption" fontWeight={600}>UPI Payment QR & Lead Forms</Typography>
                  </Stack>
                </Stack>

                <Button
                  component={RouterLink}
                  to="/templates/mini-site"
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ borderRadius: 3, fontWeight: 700, borderColor: '#38bdf8', color: '#38bdf8' }}
                >
                  Explore Mini Sites
                </Button>
              </Paper>
            </Grid>

            {/* Format 3: Full Website */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(135deg, rgba(236, 72, 153, 0.05) 0%, #ffffff 100%)',
                  border: '1.5px solid',
                  borderColor: isDark ? 'rgba(236, 72, 153, 0.3)' : 'rgba(236, 72, 153, 0.2)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: '#ec4899',
                    boxShadow: '0 12px 30px -10px rgba(236, 72, 153, 0.25)',
                  },
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      boxShadow: '0 8px 16px rgba(236, 72, 153, 0.3)',
                      flexShrink: 0,
                    }}
                  >
                    <LayersIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                      Full Website
                    </Typography>
                    <Chip
                      label="website"
                      size="small"
                      sx={{ fontWeight: 800, fontSize: '0.68rem', mt: 0.5, bgcolor: 'rgba(236, 72, 153, 0.15)', color: '#ec4899', height: 20 }}
                    />
                  </Box>
                </Stack>

                <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.7, flex: 1, mb: 3 }}>
                  Comprehensive multi-page corporate website with rich section customizer, SEO schema, and brand control.
                </Typography>

                <Stack spacing={1} sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: '#10b981', fontSize: 16 }} />
                    <Typography variant="caption" fontWeight={600}>Multi-Page Structure & Nav</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: '#10b981', fontSize: 16 }} />
                    <Typography variant="caption" fontWeight={600}>Custom Section & Brand Control</Typography>
                  </Stack>
                </Stack>

                <Button
                  component={RouterLink}
                  to="/templates/website"
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ borderRadius: 3, fontWeight: 700, borderColor: '#ec4899', color: '#ec4899' }}
                >
                  Explore Websites
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      ),
    },
    {
      id: 'workflow',
      stepNum: '02',
      title: 'Project Creation & Customization Workflow',
      subtitle: 'Build your custom business site in less than 3 minutes.',
      icon: <AutoAwesomeIcon sx={{ color: '#38bdf8', fontSize: 24 }} />,
      content: (
        <Stack spacing={3}>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '1.05rem' }}>
            SiteGen Pro provides an interactive live visual builder where every text, image, color accent, and service item updates instantly in real-time.
          </Typography>

          <Stack spacing={2.5}>
            {/* Step 1 */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '16px',
                bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2.5,
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  bgcolor: '#4f46e5',
                  color: '#fff',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '1rem',
                }}
              >
                01
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight={800} gutterBottom>
                  Choose Template & Project Format
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  Visit <code>/create-project</code> to browse vertical templates (Salon, Dental Clinic, Gym, Restaurant, Law Firm, Corporate) and select your preferred asset format.
                </Typography>
              </Box>
            </Paper>

            {/* Step 2 */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '16px',
                bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2.5,
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  bgcolor: '#38bdf8',
                  color: '#fff',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '1rem',
                }}
              >
                02
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight={800} gutterBottom>
                  Input Business Profile & Media Items
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  Enter your business name, tagline, primary phone, WhatsApp hotline, address, Google Maps pin, operating hours, service prices, and UPI payment ID.
                </Typography>
              </Box>
            </Paper>

            {/* Step 3 */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '16px',
                bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2.5,
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  bgcolor: '#ec4899',
                  color: '#fff',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: '1rem',
                }}
              >
                03
              </Box>
              <Box>
                <Typography variant="subtitle1" fontWeight={800} gutterBottom>
                  Real-time Multi-Viewport Live Preview
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  Toggle between Desktop, Tablet, and Smartphone preview modes in real-time before initiating live publishing.
                </Typography>
              </Box>
            </Paper>
          </Stack>
        </Stack>
      ),
    },
    {
      id: 'plans',
      stepNum: '03',
      title: 'Live Publishing & Entitlement Passes',
      subtitle: 'Unlock 1-Year, 2-Year, or 5-Year live web hosting access.',
      icon: <PaymentsIcon sx={{ color: '#10b981', fontSize: 24 }} />,
      content: (
        <Stack spacing={3}>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '1.05rem' }}>
            SiteGen Pro offers duration-based entitlement passes for your project via Razorpay checkout.
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '20px',
              bgcolor: isDark ? 'rgba(16, 185, 129, 0.08)' : '#f0fdf4',
              border: '1.5px solid rgba(16, 185, 129, 0.3)',
            }}
          >
            <Typography variant="h6" fontWeight={800} gutterBottom sx={{ color: '#10b981' }}>
              Razorpay Payment Integration & Validity Options
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.7 }}>
              Payments are processed securely in INR via Razorpay (UPI, Google Pay, PhonePe, Paytm, Cards, Net Banking). Signature verification ensures instant activation.
            </Typography>

            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={4}>
                <Paper elevation={0} sx={{ p: 2, borderRadius: 4, bgcolor: isDark ? 'rgba(0,0,0,0.3)' : '#ffffff', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  <Typography variant="subtitle2" fontWeight={800} color="#10b981">
                    1 Year Pass
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    365 Days Live Access
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Paper elevation={0} sx={{ p: 2, borderRadius: 4, bgcolor: isDark ? 'rgba(0,0,0,0.3)' : '#ffffff', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  <Typography variant="subtitle2" fontWeight={800} color="#10b981">
                    2 Years Pass
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    730 Days Access (Save More)
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Paper elevation={0} sx={{ p: 2, borderRadius: 4, bgcolor: isDark ? 'rgba(0,0,0,0.3)' : '#ffffff', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                  <Typography variant="subtitle2" fontWeight={800} color="#10b981">
                    5 Years Pass
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    1,825 Days Access (Best Value)
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </Stack>
      ),
    },
    {
      id: 'dashboard',
      stepNum: '04',
      title: 'Managing & Renewing Projects',
      subtitle: 'Monitor validity progress, edit content, and renew plans effortlessly.',
      icon: <DashboardIcon sx={{ color: '#ec4899', fontSize: 24 }} />,
      content: (
        <Stack spacing={3}>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '1.05rem' }}>
            All user-owned projects are listed in the <strong>My Projects Dashboard</strong> (<code>/dashboard/my-projects</code>).
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '20px',
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            }}
          >
            <Typography variant="h6" fontWeight={800} gutterBottom>
              Dashboard Control Capabilities:
            </Typography>
            <List disablePadding>
              <ListItem sx={{ py: 1 }}>
                <ListItemIcon><CheckCircleIcon sx={{ color: '#4f46e5', fontSize: 20 }} /></ListItemIcon>
                <ListItemText primary={<Typography variant="body2" fontWeight={700}>Visual Entitlement Days Counter & Linear Progress Bar</Typography>} />
              </ListItem>
              <ListItem sx={{ py: 1 }}>
                <ListItemIcon><CheckCircleIcon sx={{ color: '#4f46e5', fontSize: 20 }} /></ListItemIcon>
                <ListItemText primary={<Typography variant="body2" fontWeight={700}>One-click Content Editing & Instant Republishing</Typography>} />
              </ListItem>
              <ListItem sx={{ py: 1 }}>
                <ListItemIcon><CheckCircleIcon sx={{ color: '#4f46e5', fontSize: 20 }} /></ListItemIcon>
                <ListItemText primary={<Typography variant="body2" fontWeight={700}>Automated Renewal Prompts for Expired Plans</Typography>} />
              </ListItem>
            </List>
          </Paper>
        </Stack>
      ),
    },
    {
      id: 'sharing',
      stepNum: '05',
      title: 'Shareable QR Codes & Marketing Links',
      subtitle: 'Promote your published site across digital and physical touchpoints.',
      icon: <QrCode2Icon sx={{ color: '#f59e0b', fontSize: 24 }} />,
      content: (
        <Stack spacing={3}>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '1.05rem' }}>
            Every published website generates a unique public URL format:
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 4,
              bgcolor: isDark ? '#020617' : '#0f172a',
              color: '#38bdf8',
              fontFamily: 'Consolas, Monaco, monospace',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography variant="body2" fontFamily="inherit" fontWeight={700}>
              https://sitegenpro.com/site/your-business-slug
            </Typography>
            <Button
              size="small"
              startIcon={copiedText === 'https://sitegenpro.com/site/your-business-slug' ? <CheckIcon fontSize="small" sx={{ color: '#10b981' }} /> : <ContentCopyIcon fontSize="small" />}
              onClick={() => handleCopy('https://sitegenpro.com/site/your-business-slug')}
              sx={{ color: 'rgba(255,255,255,0.7)', textTransform: 'none' }}
            >
              {copiedText === 'https://sitegenpro.com/site/your-business-slug' ? 'Copied' : 'Copy Format'}
            </Button>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '20px',
              bgcolor: isDark ? 'rgba(245, 158, 11, 0.08)' : '#fffbeb',
              border: '1.5px solid rgba(245, 158, 11, 0.3)',
            }}
          >
            <Typography variant="h6" fontWeight={800} gutterBottom sx={{ color: '#f59e0b' }}>
              Marketing & QR Deployment Checklist:
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
              • Print QR code on physical business cards, NFC chips, and front-desk acrylic stands.
              <br />
              • Embed link in WhatsApp Business catalog and auto-replies.
              <br />
              • Add link to Instagram, Facebook, and LinkedIn Bio fields.
              <br />
              • Include link in Google Business Profile (GBP) website setting.
            </Typography>
          </Paper>
        </Stack>
      ),
    },
    {
      id: 'faqs',
      stepNum: 'FAQ',
      title: 'Frequently Asked Questions & Troubleshooting',
      subtitle: 'Common answers for business owners and developers.',
      icon: <HelpOutlineIcon sx={{ color: '#ec4899', fontSize: 24 }} />,
      content: (
        <Stack spacing={2}>
          <Accordion
            elevation={0}
            defaultExpanded
            sx={{
              borderRadius: '16px !important',
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              '&::before': { display: 'none' },
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1" fontWeight={800}>
                Can I edit my business site after publishing?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Yes! You can edit phone numbers, service items, photos, and address details anytime from your My Projects dashboard. Re-publishing updates your live site instantly.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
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
              <Typography variant="subtitle1" fontWeight={800}>
                What happens when my plan entitlement expires?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                If your plan validity expires, public visitors will see a graceful renewal notice with guidance to contact the business owner. You can renew your plan instantly from your dashboard to restore live access.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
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
              <Typography variant="subtitle1" fontWeight={800}>
                Are there any recurring hidden monthly fees?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                No! You pay once per project for your chosen duration (1 Year, 2 Years, or 5 Years) with zero hidden monthly fees.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Stack>
      ),
    },
  ];

  const filteredSections = docSections.filter((sec) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return sec.title.toLowerCase().includes(q) || sec.subtitle.toLowerCase().includes(q);
  });

  return (
    <Box sx={{ py: { xs: 4, sm: 6, md: 10 }, bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      {/* Ambient Radial Gradient Background Glow */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 800,
          maxWidth: '100vw',
          height: 400,
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(236, 72, 153, 0.08) 50%, transparent 70%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3 } }}>
        {/* Hero Title Section */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, sm: 6, md: 8 } }}>
          <Chip
            icon={<MenuBookIcon sx={{ fontSize: 16 }} />}
            label="Platform User Manual"
            sx={{
              mb: 2,
              px: 1.5,
              py: 0.5,
              fontWeight: 700,
              bgcolor: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)',
              color: isDark ? '#818cf8' : '#4f46e5',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              boxShadow: '0 4px 14px rgba(99, 102, 241, 0.2)',
            }}
          />
          <Typography
            variant="h2"
            fontWeight={900}
            gutterBottom
            sx={{
              fontSize: { xs: '1.75rem', sm: '2.8rem', md: '4rem' },
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
              background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 50%, #818cf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Documentation & Platform Guide
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 700, mx: 'auto', fontWeight: 400, fontSize: { xs: '0.88rem', sm: '1.05rem', md: '1.2rem' }, mb: { xs: 3, sm: 4 } }}
          >
            Learn how to create, customize, publish live, and manage digital business cards, mini sites, and full websites.
          </Typography>

          {/* Search Filter Bar */}
          <Box sx={{ maxWidth: 540, mx: 'auto' }}>
            <TextField
              fullWidth
              placeholder="Search topics (e.g., Razorpay, QR Code, Business Card)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#4f46e5' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 8,
                  bgcolor: isDark ? 'rgba(255,255,255,0.05)' : '#ffffff',
                  boxShadow: isDark ? '0 8px 30px rgba(0,0,0,0.4)' : '0 8px 30px rgba(0,0,0,0.06)',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                  px: { xs: 0.5, sm: 1 },
                  fontSize: { xs: '0.85rem', sm: '1rem' },
                },
              }}
            />
          </Box>
        </Box>

        {/* MAIN DOCUMENTATION LAYOUT GRID */}
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {/* Left Sidebar Index Card */}
          <Grid item xs={12} md={3.5}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, sm: 2.5 },
                borderRadius: { xs: '16px', sm: '20px' },
                bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                border: '1.5px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
                position: { md: 'sticky' },
                top: 90,
                maxWidth: '100%',
              }}
            >
              <Typography variant="caption" fontWeight={800} color="text.secondary" sx={{ px: 1, letterSpacing: '0.08em' }}>
                DOCUMENTATION INDEX
              </Typography>
              <Stack
                direction={{ xs: 'row', md: 'column' }}
                spacing={1}
                sx={{
                  mt: 1.5,
                  overflowX: { xs: 'auto', md: 'visible' },
                  pb: { xs: 1, md: 0 },
                  scrollbarWidth: 'none',
                  '&::-webkit-scrollbar': { display: 'none' },
                }}
              >
                {docSections.map((sec) => {
                  const isActive = activeTab === sec.id;
                  return (
                    <Paper
                      key={sec.id}
                      elevation={0}
                      onClick={() => setActiveTab(sec.id as typeof activeTab)}
                      sx={{
                        p: 1.2,
                        borderRadius: '14px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexShrink: { xs: 0, md: 1 },
                        whiteSpace: { xs: 'nowrap', md: 'normal' },
                        bgcolor: isActive
                          ? isDark
                            ? 'rgba(99, 102, 241, 0.2)'
                            : 'rgba(99, 102, 241, 0.08)'
                          : 'transparent',
                        border: '1px solid',
                        borderColor: isActive ? 'rgba(99, 102, 241, 0.3)' : 'transparent',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                        },
                      }}
                    >
                      <Stack direction="row" spacing={1.2} alignItems="center">
                        <Box
                          sx={{
                            width: 30,
                            height: 30,
                            borderRadius: '8px',
                            bgcolor: isActive ? 'rgba(99, 102, 241, 0.25)' : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {sec.icon}
                        </Box>
                        <Typography
                          variant="body2"
                          fontWeight={isActive ? 800 : 600}
                          color={isActive ? (isDark ? '#ffffff' : '#0f172a') : 'text.secondary'}
                          sx={{ fontSize: { xs: '0.8rem', sm: '0.88rem' } }}
                        >
                          {sec.title.split('. ')[1] || sec.title}
                        </Typography>
                      </Stack>

                      <Chip
                        label={sec.stepNum}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          ml: 1,
                          bgcolor: isActive ? '#4f46e5' : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                          color: isActive ? '#ffffff' : 'text.secondary',
                        }}
                      />
                    </Paper>
                  );
                })}
              </Stack>
            </Paper>
          </Grid>

          {/* Right Main Content Display */}
          <Grid item xs={12} md={8.5}>
            <Stack spacing={4}>
              {filteredSections.map((sec) => {
                if (searchQuery.trim() === '' && sec.id !== activeTab) return null;
                return (
                  <Paper
                    key={sec.id}
                    elevation={0}
                    sx={{
                      p: { xs: 2, sm: 3.5, md: 5 },
                      borderRadius: { xs: '18px', sm: '24px' },
                      bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                      border: '1.5px solid',
                      borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                      boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
                    }}
                  >
                    {/* Header Row */}
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Box
                        sx={{
                          width: { xs: 42, sm: 52 },
                          height: { xs: 42, sm: 52 },
                          borderRadius: '14px',
                          background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.2), rgba(236, 72, 153, 0.2))',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#4f46e5',
                          border: '1px solid rgba(79, 70, 229, 0.3)',
                          flexShrink: 0,
                        }}
                      >
                        {sec.icon}
                      </Box>
                      <Box>
                        <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em', fontSize: { xs: '1.1rem', sm: '1.35rem', md: '1.5rem' } }}>
                          {sec.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" fontWeight={500} sx={{ fontSize: { xs: '0.78rem', sm: '0.88rem' } }}>
                          {sec.subtitle}
                        </Typography>
                      </Box>
                    </Stack>

                    <Divider sx={{ my: 2.5, opacity: 0.5 }} />

                    {/* Section Body */}
                    {sec.content}
                  </Paper>
                );
              })}
            </Stack>

            {/* Bottom Call to Action Card */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4, md: 5 },
                mt: { xs: 4, md: 5 },
                borderRadius: { xs: '18px', sm: '24px' },
                background: 'linear-gradient(135deg, rgba(79,70,229,0.18) 0%, rgba(236,72,153,0.18) 100%)',
                border: '1.5px solid rgba(79,70,229,0.3)',
                textAlign: 'center',
                boxShadow: '0 20px 40px -10px rgba(79,70,229,0.2)',
              }}
            >
              <Typography variant="h4" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.02em', fontSize: { xs: '1.35rem', sm: '1.8rem', md: '2.1rem' } }}>
                Ready to launch your business presence?
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ maxWidth: 540, mx: 'auto', mb: 3, fontSize: { xs: '0.84rem', sm: '0.95rem' } }}>
                Choose from our high-converting business card, mini site, or website templates and get your live link instantly.
              </Typography>
              <Button
                component={RouterLink}
                to="/create-project"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                startIcon={<RocketLaunchIcon />}
                sx={{
                  borderRadius: 8,
                  px: { xs: 3, sm: 5 },
                  py: 1.5,
                  width: { xs: '100%', sm: 'auto' },
                  fontWeight: 800,
                  fontSize: { xs: '0.92rem', sm: '1.05rem' },
                  textTransform: 'none',
                  background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                  boxShadow: '0 10px 30px -10px rgba(236, 72, 153, 0.6)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #4338ca, #db2777)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Create Project Now
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
