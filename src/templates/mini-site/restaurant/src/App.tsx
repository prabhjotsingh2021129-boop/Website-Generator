import { useState } from 'react';
import CallIcon from '@mui/icons-material/Call';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageIcon from '@mui/icons-material/Language';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import NavigationIcon from '@mui/icons-material/Navigation';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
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
import { safeLinkUrl } from '@/utils/safeUrl';

const DEFAULT_BANNER =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1400';

const DEFAULT_SERVICE_IMAGES = [
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
];

const DEFAULT_GALLERY = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
];

export default function App() {
  const config = useSiteConfig();
  const [upiCopied, setUpiCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const copperAccent = '#d97706';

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
        background: 'linear-gradient(145deg, #18181b 0%, #27272a 60%, #18181b 100%)',
        color: '#ffffff',
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
        {/* HERO SECTION */}
        <Box sx={{ position: 'relative' }}>
          {/* Banner Image Container */}
          <Box
            sx={{
              height: { xs: 260, sm: 340, md: 400 },
              borderRadius: '24px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(217, 119, 6, 0.25)',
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
                  'linear-gradient(180deg, rgba(24,24,27,0.2) 0%, rgba(24,24,27,0.75) 100%)',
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
              bgcolor: 'rgba(24, 24, 27, 0.92)',
              backdropFilter: 'blur(16px)',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(217, 119, 6, 0.2)',
              border: '1px solid rgba(217, 119, 6, 0.3)',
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
                  bgcolor: copperAccent,
                  border: '3px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  flexShrink: 0,
                }}
              >
                <RestaurantMenuIcon sx={{ fontSize: 38 }} />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontWeight: 700,
                    fontSize: '1.4rem',
                    color: '#ffffff',
                    lineHeight: 1.2,
                  }}
                >
                  {config.businessName}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.84rem',
                    color: copperAccent,
                    mt: 0.3,
                  }}
                >
                  {config.tagline || 'Gourmet Fine Dining & Cafe'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.78rem',
                    color: '#a1a1aa',
                    mt: 0.2,
                  }}
                >
                  {config.about ? `${config.about.slice(0, 55)}...` : 'Artisan Cuisine & Banquets'}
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
                  bgcolor: 'rgba(255,255,255,0.08)',
                  color: '#3b82f6',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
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
                  bgcolor: 'rgba(255,255,255,0.08)',
                  color: '#e4405f',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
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
                  bgcolor: 'rgba(255,255,255,0.08)',
                  color: '#ff0000',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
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
                  bgcolor: 'rgba(255,255,255,0.08)',
                  color: copperAccent,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
                }}
              >
                <LanguageIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  bgcolor: 'rgba(255,255,255,0.08)',
                  color: '#0a66c2',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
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
                  bgcolor: 'rgba(255,255,255,0.08)',
                  color: '#25D366',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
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
              bgcolor: 'rgba(255,255,255,0.1)',
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              border: '1px solid rgba(217,119,6,0.3)',
              '&:hover': { bgcolor: 'rgba(217,119,6,0.2)' },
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
              bgcolor: 'rgba(255,255,255,0.1)',
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              border: '1px solid rgba(217,119,6,0.3)',
              '&:hover': { bgcolor: 'rgba(217,119,6,0.2)' },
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
              bgcolor: copperAccent,
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 800,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(217,119,6,0.3)',
              '&:hover': { bgcolor: '#b45309' },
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
                bgcolor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(217, 119, 6, 0.2)',
                color: '#ffffff',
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
                  bgcolor: 'rgba(217, 119, 6, 0.15)',
                  color: copperAccent,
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
                    color: copperAccent,
                    textTransform: 'uppercase',
                  }}
                >
                  CONTACT NUMBER
                </Typography>
                <Typography
                  component="a"
                  href={phoneHref || '#'}
                  sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff', textDecoration: 'none' }}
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
                bgcolor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(217, 119, 6, 0.2)',
                color: '#ffffff',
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
                  bgcolor: 'rgba(217, 119, 6, 0.15)',
                  color: copperAccent,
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
                    color: copperAccent,
                    textTransform: 'uppercase',
                  }}
                >
                  MAIL ADDRESS
                </Typography>
                <Typography
                  component="a"
                  href={emailHref || '#'}
                  sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff', textDecoration: 'none' }}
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
                bgcolor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(217, 119, 6, 0.2)',
                color: '#ffffff',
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
                  bgcolor: 'rgba(217, 119, 6, 0.15)',
                  color: copperAccent,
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
                    color: copperAccent,
                    textTransform: 'uppercase',
                  }}
                >
                  OFFICIAL ADDRESS
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff' }}>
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
            height: 280,
            border: '1px solid rgba(217, 119, 6, 0.25)',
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
            bgcolor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(217, 119, 6, 0.2)',
            color: '#ffffff',
          }}
        >
          <Typography sx={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: '1.6rem', color: '#ffffff', mb: 2 }}>
            About Our Cuisine
          </Typography>
          <Typography
            sx={{
              color: '#d4d4d8',
              fontSize: '0.92rem',
              lineHeight: 1.75,
            }}
          >
            {config.about}
          </Typography>
        </Card>

        {/* SIGNATURE MENU GRID */}
        <Box>
          <Typography sx={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: '1.5rem', color: '#ffffff', mb: 2.5 }}>
            Chef Specials & Menu
          </Typography>

          <Grid container spacing={2.5}>
            {config.services.map((service, idx) => (
              <Grid item xs={12} sm={6} md={3} key={service.title}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: '20px',
                    bgcolor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(217, 119, 6, 0.2)',
                    color: '#ffffff',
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
                    <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#ffffff', mb: 0.8 }}>
                      {service.title}
                    </Typography>
                    <Typography sx={{ color: '#a1a1aa', fontSize: '0.8rem', lineHeight: 1.5, flexGrow: 1 }}>
                      {service.description || 'Artisan culinary item crafted with organic ingredients.'}
                    </Typography>
                    {service.price && (
                      <Typography sx={{ mt: 1.5, fontWeight: 800, color: copperAccent, fontSize: '0.9rem' }}>
                        {service.price}
                      </Typography>
                    )}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* GALLERY SECTION */}
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
            <Typography sx={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: '1.5rem', color: '#ffffff' }}>
              Culinary Gallery
            </Typography>
            <Box
              sx={{
                bgcolor: 'rgba(217, 119, 6, 0.15)',
                color: copperAccent,
                px: 1.2,
                py: 0.3,
                borderRadius: '6px',
                fontSize: '0.7rem',
                fontWeight: 700,
                border: '1px solid rgba(217, 119, 6, 0.3)',
              }}
            >
              🍷 FOOD & AMBIENCE
            </Box>
          </Box>

          <Grid container spacing={2}>
            {(config.galleryImages ?? DEFAULT_GALLERY).map((imgUrl, i) => (
              <Grid item xs={6} sm={4} md={2.4} key={i}>
                <Card
                  sx={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    height: 140,
                    border: '1px solid rgba(217, 119, 6, 0.2)',
                  }}
                >
                  <Box
                    component="img"
                    src={imgUrl}
                    alt={`Gallery ${i}`}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* PAYMENT & BANK DETAILS SECTION */}
        <Card
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(217, 119, 6, 0.2)',
            color: '#ffffff',
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              bgcolor: 'rgba(217, 119, 6, 0.15)',
              color: copperAccent,
              px: 1.4,
              py: 0.3,
              borderRadius: '999px',
              fontSize: '0.7rem',
              fontWeight: 700,
              mb: 1,
            }}
          >
            BILL PAYMENT
          </Box>
          <Typography sx={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: '1.5rem', color: '#ffffff', mb: 2.5 }}>
            Bank & Instant Payment Details
          </Typography>

          {/* Bank Info Cards Grid */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid rgba(217, 119, 6, 0.2)', bgcolor: 'rgba(0,0,0,0.3)' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: copperAccent }}>
                  BANK NAME
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', mt: 0.3 }}>
                  Bank Of Baroda
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid rgba(217, 119, 6, 0.2)', bgcolor: 'rgba(0,0,0,0.3)' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: copperAccent }}>
                  ACCOUNT HOLDER
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', mt: 0.3 }}>
                  {config.businessName}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid rgba(217, 119, 6, 0.2)', bgcolor: 'rgba(0,0,0,0.3)' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: copperAccent }}>
                  ACCOUNT TYPE
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', mt: 0.3 }}>
                  Current Account
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid rgba(217, 119, 6, 0.2)', bgcolor: 'rgba(0,0,0,0.3)' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: copperAccent }}>
                  ACCOUNT NUMBER
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', mt: 0.3 }}>
                  78450200002946
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid rgba(217, 119, 6, 0.2)', bgcolor: 'rgba(0,0,0,0.3)' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: copperAccent }}>
                  IFSC CODE
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#ffffff', mt: 0.3 }}>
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
              bgcolor: 'rgba(217, 119, 6, 0.1)',
              border: '1px solid rgba(217, 119, 6, 0.3)',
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
              }}
            />

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', sm: 'flex-start' } }}>
              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: copperAccent }}>
                UPI ID
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: '#ffffff', mb: 1.2 }}>
                {upiId}
              </Typography>
              <Button
                variant="outlined"
                onClick={handleCopyUpi}
                startIcon={<ContentCopyIcon />}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.08)',
                  borderColor: copperAccent,
                  color: copperAccent,
                  borderRadius: '999px',
                  px: 2,
                  py: 0.6,
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'rgba(217, 119, 6, 0.2)' },
                }}
              >
                {upiCopied ? 'Copied!' : 'Copy UPI ID'}
              </Button>
            </Box>
          </Box>
        </Card>

        {/* TABLE RESERVATION FORM SECTION */}
        <Card
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(217, 119, 6, 0.2)',
            color: '#ffffff',
          }}
        >
          <Typography sx={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: '1.6rem', color: '#ffffff', mb: 2.5 }}>
            Book a Table Reservation
          </Typography>

          {submitted ? (
            <Box sx={{ p: 3, bgcolor: 'rgba(217, 119, 6, 0.15)', borderRadius: '16px', color: copperAccent, fontWeight: 700 }}>
              Thank you! Your table reservation request has been received. Our host will confirm your booking shortly.
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmitQuote}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: copperAccent, mb: 0.8 }}>
                    GUEST NAME *
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Your name"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(0,0,0,0.4)',
                        borderRadius: '12px',
                        color: '#ffffff',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: copperAccent, mb: 0.8 }}>
                    PHONE NUMBER *
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="+91 XXXXX XXXXX"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(0,0,0,0.4)',
                        borderRadius: '12px',
                        color: '#ffffff',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: copperAccent, mb: 0.8 }}>
                    EMAIL ADDRESS *
                  </Typography>
                  <TextField
                    fullWidth
                    type="email"
                    placeholder="you@example.com"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(0,0,0,0.4)',
                        borderRadius: '12px',
                        color: '#ffffff',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: copperAccent, mb: 0.8 }}>
                    RESERVATION DETAILS (GUESTS & TIME) *
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Number of guests, preferred date, time slot, and special requests..."
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(0,0,0,0.4)',
                        borderRadius: '12px',
                        color: '#ffffff',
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
                      bgcolor: copperAccent,
                      color: '#ffffff',
                      borderRadius: '999px',
                      py: 1.2,
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      textTransform: 'none',
                      boxShadow: '0 4px 14px rgba(217, 119, 6, 0.35)',
                      '&:hover': {
                        bgcolor: '#b45309',
                      },
                    }}
                  >
                    Confirm Table Reservation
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
