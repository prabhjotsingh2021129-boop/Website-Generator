import { useState } from 'react';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageIcon from '@mui/icons-material/Language';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import NavigationIcon from '@mui/icons-material/Navigation';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SendIcon from '@mui/icons-material/Send';
import ShareIcon from '@mui/icons-material/Share';
import StorefrontIcon from '@mui/icons-material/Storefront';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import YouTubeIcon from '@mui/icons-material/YouTube';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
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
import { MiniSiteBottomNav } from '@templates/_shared/components/MiniSiteBottomNav';
import { BankDetailsCard } from '@templates/_shared/components/BankDetailsCard';
import { GalleryLightboxModal } from '@templates/_shared/components/GalleryLightboxModal';
import { safeLinkUrl } from '@/utils/safeUrl';

const DEFAULT_BANNER =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1400';

const DEFAULT_SERVICE_IMAGES = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600',
];

const DEFAULT_GALLERY = [
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1542744094-3a3172720177?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600',
];

const STATS = [
  { value: '500+', label: 'Corporate Clients' },
  { value: '99.9%', label: 'SLA Uptime' },
  { value: '25k+', label: 'Digital Cards' },
];

export default function App() {
  const config = useSiteConfig();
  const [submitted, setSubmitted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const blueAccent = '#38bdf8';

  // `undefined` means unconfigured, so the template defaults apply; `[]` means the
  // owner explicitly cleared the gallery and it must not be refilled with samples.
  const configuredGallery = config.galleryImages?.filter(Boolean);
  const galleryToRender = configuredGallery ?? DEFAULT_GALLERY;

  const phoneHref = config.phone ? `tel:${config.phone}` : undefined;
  const whatsappHref = config.whatsapp
    ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}`
    : undefined;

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

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 2, md: 5 },
        px: { xs: 1.5, sm: 3 },
        pb: { xs: 10, sm: 12 },
        background: 'linear-gradient(145deg, #0b132b 0%, #1c2541 60%, #0b132b 100%)',
        color: '#ffffff',
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
        {/* HERO SECTION (id="gx-sec-contact") */}
        <Box id="gx-sec-contact" sx={{ position: 'relative' }}>
          {/* Banner Image Container */}
          <Box
            sx={{
              height: { xs: 260, sm: 340, md: 400 },
              borderRadius: '24px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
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
                  'linear-gradient(180deg, rgba(11,19,43,0.2) 0%, rgba(11,19,43,0.7) 100%)',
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
              bgcolor: 'rgba(15, 23, 42, 0.88)',
              backdropFilter: 'blur(16px)',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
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
                  bgcolor: blueAccent,
                  border: '3px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0b132b',
                  flexShrink: 0,
                }}
              >
                <StorefrontIcon sx={{ fontSize: 38 }} />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontWeight: 800,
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
                    color: blueAccent,
                    mt: 0.3,
                  }}
                >
                  {config.tagline || 'Enterprise Corporate Solutions'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.78rem',
                    color: '#94a3b8',
                    mt: 0.2,
                  }}
                >
                  {config.about ? `${config.about.slice(0, 55)}...` : 'Corporate Tech & Media'}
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
                  color: blueAccent,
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
              border: '1px solid rgba(255,255,255,0.2)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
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
              border: '1px solid rgba(255,255,255,0.2)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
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
              bgcolor: blueAccent,
              color: '#0b132b',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(56,189,248,0.3)',
              '&:hover': { bgcolor: '#0284c7', color: '#fff' },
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

        {/* ENTERPRISE STATS COUNTERS */}
        <Grid container spacing={2}>
          {STATS.map((stat) => (
            <Grid item xs={4} key={stat.label}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: '16px',
                  bgcolor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  textAlign: 'center',
                }}
              >
                <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.2rem', sm: '1.6rem' }, color: blueAccent }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8', mt: 0.2 }}>
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* EMBEDDED GOOGLE MAP SECTION */}
        <Card
          sx={{
            borderRadius: '24px',
            overflow: 'hidden',
            height: 280,
            border: '1px solid rgba(255, 255, 255, 0.1)',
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

        {/* ABOUT US SECTION (id="gx-sec-about") */}
        <Card
          id="gx-sec-about"
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#ffffff',
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: '1.6rem', color: '#ffffff', mb: 2 }}>
            About Us
          </Typography>
          <Typography
            sx={{
              color: '#cbd5e1',
              fontSize: '0.92rem',
              lineHeight: 1.75,
            }}
          >
            {config.about}
          </Typography>
        </Card>

        {/* SERVICES GRID (id="gx-sec-services") */}
        <Box id="gx-sec-services">
          <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#ffffff', mb: 2.5 }}>
            Our Corporate Solutions
          </Typography>

          <Grid container spacing={2.5}>
            {config.services.map((service, idx) => (
              <Grid item xs={12} sm={6} md={3} key={service.title}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: '20px',
                    bgcolor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#ffffff',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: 'rgba(56,189,248,0.4)',
                    },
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
                    <Typography sx={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.5, flexGrow: 1 }}>
                      {service.description || 'Enterprise solution engineered for high reliability.'}
                    </Typography>
                    {service.price && (
                      <Typography sx={{ mt: 1.5, fontWeight: 800, color: blueAccent, fontSize: '0.9rem' }}>
                        {service.price}
                      </Typography>
                    )}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* GALLERY SECTION (id="gx-sec-gallery") */}
        <Box id="gx-sec-gallery">
          <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#ffffff', mb: 2.5 }}>
            Corporate Showcase Gallery
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              overflowX: 'auto',
              pb: 1,
              '&::-webkit-scrollbar': { height: 8 },
            }}
          >
            {galleryToRender.map((imgUrl, i) => (
              <Card
                key={i}
                onClick={() => {
                  setLightboxIndex(i);
                  setLightboxOpen(true);
                }}
                sx={{
                  minWidth: { xs: 180, sm: 240 },
                  borderRadius: '18px',
                  overflow: 'hidden',
                  height: 160,
                  bgcolor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  flexShrink: 0,
                  position: 'relative',
                  cursor: 'pointer',
                  '&:hover .lightbox-overlay': { opacity: 1 },
                }}
              >
                <Box
                  component="img"
                  src={imgUrl}
                  alt={`Gallery ${i + 1}`}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <Box
                  className="lightbox-overlay"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: 'rgba(11, 19, 43, 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: blueAccent,
                    opacity: 0,
                    transition: 'opacity 0.2s ease',
                  }}
                >
                  <ZoomInIcon fontSize="medium" />
                </Box>
              </Card>
            ))}
          </Box>
        </Box>

        {/* PAYMENT & BANK DETAILS (id="gx-sec-payment") */}
        <BankDetailsCard isDark={true} />

        {/* GET A QUOTE / ENQUIRY SECTION (id="gx-sec-enquiry") */}
        <Card
          id="gx-sec-enquiry"
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#ffffff',
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: '1.6rem', color: '#ffffff', mb: 2.5 }}>
            Enterprise Inquiry & Quote
          </Typography>

          {submitted ? (
            <Box sx={{ p: 3, bgcolor: 'rgba(56,189,248,0.15)', borderRadius: '16px', color: blueAccent, fontWeight: 700 }}>
              Thank you! Your corporate inquiry has been submitted. Our enterprise manager will contact you.
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmitQuote}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', mb: 0.8 }}>
                    FULL NAME *
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Your name"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(255,255,255,0.05)',
                        borderRadius: '12px',
                        color: '#ffffff',
                        '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', mb: 0.8 }}>
                    PHONE NUMBER *
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="+91 XXXXX XXXXX"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(255,255,255,0.05)',
                        borderRadius: '12px',
                        color: '#ffffff',
                        '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', mb: 0.8 }}>
                    CORPORATE EMAIL *
                  </Typography>
                  <TextField
                    fullWidth
                    type="email"
                    placeholder="you@company.com"
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(255,255,255,0.05)',
                        borderRadius: '12px',
                        color: '#ffffff',
                        '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', mb: 0.8 }}>
                    REQUIREMENTS *
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Describe your project goals..."
                    required
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(255,255,255,0.05)',
                        borderRadius: '12px',
                        color: '#ffffff',
                        '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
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
                      bgcolor: blueAccent,
                      color: '#0b132b',
                      borderRadius: '999px',
                      py: 1.2,
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      textTransform: 'none',
                      boxShadow: '0 4px 14px rgba(56,189,248,0.3)',
                      '&:hover': {
                        bgcolor: '#0284c7',
                        color: '#ffffff',
                      },
                    }}
                  >
                    Submit Corporate Inquiry
                  </Button>
                </Grid>
              </Grid>
            </Box>
          )}
        </Card>
      </Container>

      {/* FLOATING BOTTOM NAVIGATION BAR */}
      <MiniSiteBottomNav />

      {/* GALLERY LIGHTBOX MODAL */}
      <GalleryLightboxModal
        open={lightboxOpen}
        images={galleryToRender}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />
    </Box>
  );
}
