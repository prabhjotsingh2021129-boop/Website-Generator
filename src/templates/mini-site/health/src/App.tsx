import { useState } from 'react';
import CallIcon from '@mui/icons-material/Call';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageIcon from '@mui/icons-material/Language';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import NavigationIcon from '@mui/icons-material/Navigation';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SendIcon from '@mui/icons-material/Send';
import ShareIcon from '@mui/icons-material/Share';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import YouTubeIcon from '@mui/icons-material/YouTube';
import {
  Box,
  Button,
  Card,
  Container,
  Grid,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import { useSiteConfig } from '@templates/_shared/context/SiteConfigContext';
import { MiniSiteGallery } from '@shared/components/MiniSiteGallery';
import { safeLinkUrl } from '@/utils/safeUrl';

const DEFAULT_BANNER =
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1400';

const DEFAULT_SERVICE_IMAGES = [
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
];

export default function App() {
  const config = useSiteConfig();
  const [upiCopied, setUpiCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const medicalBlue = '#0284c7';

  const phoneHref = config.phone ? `tel:${config.phone}` : undefined;
  const whatsappHref = config.whatsapp
    ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}`
    : undefined;
  const emailHref = config.email ? `mailto:${config.email}` : undefined;
  const upiId = `${config.phone?.replace(/\D/g, '') || '9888244551'}@okbizaxis`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: config.businessName,
        text: `${config.businessName} - ${config.tagline}`,
        url: window.location.href,
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleCopyUpi = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(upiId);
      setUpiCopied(true);
      setTimeout(() => setUpiCopied(false), 2000);
    }
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 2, md: 5 },
        px: { xs: 1.5, sm: 3 },
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0fdf4 100%)',
        color: '#0f172a',
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
        {/* EMERGENCY HELPLINE BANNER */}
        <Box
          sx={{
            bgcolor: '#0284c7',
            color: '#ffffff',
            borderRadius: '16px',
            p: 1.5,
            px: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1,
            boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#22c55e' }} />
            <Typography sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
              🚨 24/7 Patient Emergency Helpline: {config.phone}
            </Typography>
          </Box>
          <Button
            component="a"
            href={phoneHref || '#'}
            size="small"
            sx={{
              bgcolor: '#ffffff',
              color: medicalBlue,
              fontWeight: 800,
              fontSize: '0.75rem',
              borderRadius: '999px',
              px: 2,
              '&:hover': { bgcolor: '#f0f9ff' },
            }}
          >
            Call Doctor Now
          </Button>
        </Box>

        {/* HERO SECTION */}
        <Box sx={{ position: 'relative' }}>
          {/* Banner Image Container */}
          <Box
            sx={{
              height: { xs: 260, sm: 340, md: 400 },
              borderRadius: '24px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 12px 32px rgba(2, 132, 199, 0.12)',
            }}
          >
            <Box
              component="img"
              src={config.heroImageUrl || DEFAULT_BANNER}
              alt={config.businessName}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(2,132,199,0.15) 0%, rgba(2,132,199,0.45) 100%)',
              }}
            />
          </Box>

          {/* Glassmorphic Floating Profile Card */}
          <Box
            sx={{
              mt: { xs: -8, md: 0 },
              position: { md: 'absolute' },
              bottom: { md: 24 },
              left: { md: 24 },
              zIndex: 3,
              bgcolor: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(16px)',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(2, 132, 199, 0.15)',
              border: '1px solid rgba(2, 132, 199, 0.25)',
              p: { xs: 2.5, sm: 3 },
              maxWidth: { md: 460 },
              width: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  bgcolor: medicalBlue,
                  border: '3px solid #ffffff',
                  boxShadow: '0 6px 18px rgba(2, 132, 199, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  flexShrink: 0,
                }}
              >
                <MedicalServicesIcon sx={{ fontSize: 38 }} />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: '1.4rem',
                    color: '#0f172a',
                    lineHeight: 1.2,
                  }}
                >
                  {config.businessName}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.84rem',
                    color: medicalBlue,
                    mt: 0.3,
                  }}
                >
                  {config.tagline || 'Healthcare & Wellness Clinic'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.78rem',
                    color: '#64748b',
                    mt: 0.2,
                  }}
                >
                  {config.about ? `${config.about.slice(0, 55)}...` : 'Multi-Specialty Care'}
                </Typography>
              </Box>
            </Box>

            {/* Social Icons Row */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
              <IconButton
                component="a"
                href={safeLinkUrl(config.social?.facebook) || '#'}
                target="_blank"
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  bgcolor: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  color: '#1877f2',
                }}
              >
                <FacebookIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                component="a"
                href={safeLinkUrl(config.social?.instagram) || '#'}
                target="_blank"
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  bgcolor: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  color: '#e4405f',
                }}
              >
                <InstagramIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                component="a"
                href={safeLinkUrl(config.social?.youtube) || '#'}
                target="_blank"
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  bgcolor: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  color: '#ff0000',
                }}
              >
                <YouTubeIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                component="a"
                href={safeLinkUrl(config.googleMapsLink) || '#'}
                target="_blank"
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  bgcolor: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  color: medicalBlue,
                }}
              >
                <LanguageIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  bgcolor: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  color: '#0a66c2',
                }}
              >
                <LinkedInIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                component="a"
                href={whatsappHref || '#'}
                target="_blank"
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  bgcolor: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  color: '#25D366',
                }}
              >
                <WhatsAppIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          </Box>
        </Box>

        {/* TOP ACTION BUTTONS ROW */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
            gap: 1.5,
            mt: { xs: 1, md: 0 },
          }}
        >
          <Button
            variant="contained"
            onClick={handleShare}
            startIcon={<ShareIcon />}
            sx={{
              bgcolor: '#ffffff',
              color: '#0f172a',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
              '&:hover': { bgcolor: '#f8fafc' },
            }}
          >
            Share
          </Button>

          <Button
            variant="contained"
            component="a"
            href={safeLinkUrl(config.googleMapsLink) || '#'}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<NavigationIcon />}
            sx={{
              bgcolor: '#ffffff',
              color: '#0f172a',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
              '&:hover': { bgcolor: '#f8fafc' },
            }}
          >
            Navigate
          </Button>

          <Button
            variant="contained"
            component="a"
            href={phoneHref || '#'}
            startIcon={<PersonAddIcon />}
            sx={{
              bgcolor: medicalBlue,
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(2,132,199,0.3)',
              '&:hover': { bgcolor: '#0284c7' },
            }}
          >
            Save Contact
          </Button>

          <Button
            variant="contained"
            component="a"
            href={whatsappHref || '#'}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<WhatsAppIcon />}
            sx={{
              bgcolor: '#00b050',
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(0,176,80,0.25)',
              '&:hover': { bgcolor: '#009644' },
            }}
          >
            WhatsApp
          </Button>
        </Box>

        {/* CONTACT INFO CARDS ROW */}
        <Grid container spacing={2.5}>
          <Grid item xs={12} sm={6}>
            <Card
              sx={{
                p: 2.5,
                borderRadius: '20px',
                bgcolor: '#ffffff',
                boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: '#e0f2fe',
                  color: medicalBlue,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <CallIcon sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#64748b',
                    textTransform: 'uppercase',
                  }}
                >
                  CONTACT NUMBER
                </Typography>
                <Typography
                  component="a"
                  href={phoneHref || '#'}
                  sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', textDecoration: 'none' }}
                >
                  {config.phone}
                </Typography>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Card
              sx={{
                p: 2.5,
                borderRadius: '20px',
                bgcolor: '#ffffff',
                boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: '#e0f2fe',
                  color: medicalBlue,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <EmailIcon sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#64748b',
                    textTransform: 'uppercase',
                  }}
                >
                  MAIL ADDRESS
                </Typography>
                <Typography
                  component="a"
                  href={emailHref || '#'}
                  sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', textDecoration: 'none' }}
                >
                  {config.email}
                </Typography>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card
              sx={{
                p: 2.5,
                borderRadius: '20px',
                bgcolor: '#ffffff',
                boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: '#e0f2fe',
                  color: medicalBlue,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <LocationOnIcon sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#64748b',
                    textTransform: 'uppercase',
                  }}
                >
                  OFFICIAL ADDRESS
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a' }}>
                  {[config.address, config.city, config.state].filter(Boolean).join(', ')}
                </Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>

        {/* EMBEDDED GOOGLE MAP SECTION */}
        <Card
          sx={{
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
            height: 280,
            border: '1px solid #e2e8f0',
          }}
        >
          <Box
            component="iframe"
            title="Business Location"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              `${config.businessName} ${config.address} ${config.city}`
            )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
          />
        </Card>

        {/* ABOUT US SECTION */}
        <Card
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: '#ffffff',
            boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: '1.6rem', color: '#0f172a', mb: 2 }}>
            About Our Clinic
          </Typography>
          <Typography
            sx={{
              color: '#334155',
              fontSize: '0.92rem',
              lineHeight: 1.75,
            }}
          >
            {config.about}
          </Typography>
        </Card>

        {/* OUR MEDICAL SERVICES GRID */}
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#0f172a', mb: 2.5 }}>
            Medical Services & Consultations
          </Typography>

          <Grid container spacing={2.5}>
            {config.services.map((service, idx) => (
              <Grid item xs={12} sm={6} md={3} key={service.title}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: '20px',
                    bgcolor: '#ffffff',
                    boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Box
                    component="img"
                    src={service.image || DEFAULT_SERVICE_IMAGES[idx % DEFAULT_SERVICE_IMAGES.length]}
                    alt={service.title}
                    sx={{ width: '100%', height: 180, objectFit: 'cover' }}
                  />
                  <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a', mb: 0.8 }}>
                      {service.title}
                    </Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.8rem', lineHeight: 1.5, flexGrow: 1 }}>
                      {service.description || 'Specialized medical care provided by licensed healthcare professionals.'}
                    </Typography>
                    {service.price && (
                      <Typography sx={{ mt: 1.5, fontWeight: 800, color: medicalBlue, fontSize: '0.9rem' }}>
                        {service.price}
                      </Typography>
                    )}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <MiniSiteGallery />

        {/* PAYMENT & BANK DETAILS SECTION */}
        <Card
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: '#ffffff',
            boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              bgcolor: '#e0f2fe',
              color: medicalBlue,
              border: '1px solid rgba(2,132,199,0.2)',
              px: 1.4,
              py: 0.3,
              borderRadius: '999px',
              fontSize: '0.7rem',
              fontWeight: 700,
              mb: 1,
            }}
          >
            PATIENT PAYMENT
          </Box>
          <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#0f172a', mb: 2.5 }}>
            Bank & Consultation Fee Details
          </Typography>

          {/* Bank Info Cards Grid */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  BANK NAME
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  Bank Of Baroda
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  ACCOUNT HOLDER
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  {config.businessName}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  ACCOUNT TYPE
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  Current Account
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  ACCOUNT NUMBER
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  78450200002946
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  IFSC CODE
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  BARB0VJMLUD
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* UPI QR Code Box */}
          <Box
            sx={{
              p: { xs: 2.5, sm: 3 },
              borderRadius: '20px',
              bgcolor: '#e0f2fe',
              border: '1px solid rgba(2,132,199,0.2)',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              gap: 2.5,
            }}
          >
            <Box
              component="img"
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                `upi://pay?pa=${upiId}&pn=${encodeURIComponent(config.businessName)}`
              )}`}
              alt="UPI QR Code"
              sx={{
                width: 100,
                height: 100,
                borderRadius: '12px',
                bgcolor: '#ffffff',
                p: 1,
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
              }}
            />

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', sm: 'flex-start' } }}>
              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: medicalBlue }}>
                UPI ID
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: '#0f172a', mb: 1.2 }}>
                {upiId}
              </Typography>
              <Button
                variant="outlined"
                onClick={handleCopyUpi}
                startIcon={<ContentCopyIcon />}
                sx={{
                  bgcolor: '#ffffff',
                  borderColor: medicalBlue,
                  color: medicalBlue,
                  borderRadius: '999px',
                  px: 2,
                  py: 0.6,
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#f0f9ff' },
                }}
              >
                {upiCopied ? 'Copied!' : 'Copy UPI ID'}
              </Button>
            </Box>
          </Box>
        </Card>

        {/* BOOK AN APPOINTMENT FORM SECTION */}
        <Card
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: '#ffffff',
            boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: '1.6rem', color: '#0f172a', mb: 2.5 }}>
            Book a Patient Consultation
          </Typography>

          {submitted ? (
            <Box sx={{ p: 3, bgcolor: '#e0f2fe', borderRadius: '16px', color: medicalBlue, fontWeight: 700 }}>
              Thank you! Your appointment request has been submitted. Our clinic team will confirm your slot shortly.
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmitQuote}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>
                    PATIENT FULL NAME *
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Patient name"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: '#f8fafc',
                        borderRadius: '12px',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>
                    PHONE NUMBER *
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="+91 XXXXX XXXXX"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: '#f8fafc',
                        borderRadius: '12px',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>
                    EMAIL ADDRESS *
                  </Typography>
                  <TextField
                    fullWidth
                    type="email"
                    placeholder="patient@example.com"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: '#f8fafc',
                        borderRadius: '12px',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>
                    HEALTH CONCERN / APPOINTMENT REASON *
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Describe your health symptoms or requested appointment date..."
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: '#f8fafc',
                        borderRadius: '12px',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    startIcon={<SendIcon />}
                    sx={{
                      bgcolor: medicalBlue,
                      color: '#ffffff',
                      borderRadius: '999px',
                      py: 1.2,
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      textTransform: 'none',
                      boxShadow: '0 4px 14px rgba(2,132,199,0.3)',
                      '&:hover': {
                        bgcolor: '#0284c7',
                      },
                    }}
                  >
                    Confirm Appointment Request
                  </Button>
                </Grid>
              </Grid>
            </Box>
          )}
        </Card>
      </Container>
    </Box>
  );
}
