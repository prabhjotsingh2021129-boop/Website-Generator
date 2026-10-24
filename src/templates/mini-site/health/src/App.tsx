import { useState } from 'react';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageIcon from '@mui/icons-material/Language';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import NavigationIcon from '@mui/icons-material/Navigation';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SendIcon from '@mui/icons-material/Send';
import ShareIcon from '@mui/icons-material/Share';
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
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1400';

const DEFAULT_SERVICE_IMAGES = [
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
];

const DEFAULT_GALLERY = [
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
];

export default function App() {
  const config = useSiteConfig();
  const [submitted, setSubmitted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const medicalBlue = '#0284c7';

  // `undefined` means unconfigured, so the template defaults apply; `[]` means the
  // owner explicitly cleared the gallery and it must not be refilled with samples.
  const configuredGallery = config.galleryImages?.filter(Boolean);
  const galleryToRender = configuredGallery ?? DEFAULT_GALLERY;

  const phoneHref = config.phone ? `tel:${config.phone}` : undefined;
  const whatsappHref = config.whatsapp
    ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}`
    : undefined;
  const emailHref = config.email ? `mailto:${config.email}` : undefined;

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
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0fdf4 100%)',
        color: '#0f172a',
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
        <Box id="gx-sec-contact" sx={{ position: 'relative' }}>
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
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.3) 100%)',
              }}
            />
          </Box>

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
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.8)',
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
                  bgcolor: '#ffffff',
                  border: `3px solid ${medicalBlue}`,
                  boxShadow: '0 6px 18px rgba(2, 132, 199, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: medicalBlue,
                  flexShrink: 0,
                }}
              >
                <MedicalServicesIcon sx={{ fontSize: 38 }} />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontWeight: 900,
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
                  {config.tagline || 'Advanced Medical & Wellness Care'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.78rem',
                    color: '#64748b',
                    mt: 0.2,
                  }}
                >
                  {config.about ? `${config.about.slice(0, 55)}...` : 'Comprehensive Healthcare Clinic'}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
              <IconButton component="a" href={safeLinkUrl(config.social?.facebook) || '#'} target="_blank" sx={{ color: '#1877f2' }}><FacebookIcon fontSize="small" /></IconButton>
              <IconButton component="a" href={safeLinkUrl(config.social?.instagram) || '#'} target="_blank" sx={{ color: '#e4405f' }}><InstagramIcon fontSize="small" /></IconButton>
              <IconButton component="a" href={safeLinkUrl(config.social?.youtube) || '#'} target="_blank" sx={{ color: '#ff0000' }}><YouTubeIcon fontSize="small" /></IconButton>
              <IconButton component="a" href={safeLinkUrl(config.googleMapsLink) || '#'} target="_blank" sx={{ color: medicalBlue }}><LanguageIcon fontSize="small" /></IconButton>
              <IconButton component="a" href={whatsappHref || '#'} target="_blank" sx={{ color: '#25D366' }}><WhatsAppIcon fontSize="small" /></IconButton>
            </Box>
          </Box>
        </Box>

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
            Share Profile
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
            Get Directions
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
              fontWeight: 800,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)',
              '&:hover': { bgcolor: '#0369a1' },
            }}
          >
            Save Doctor Contact
          </Button>

          <Button
            variant="contained"
            component="a"
            href={whatsappHref || '#'}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<WhatsAppIcon />}
            sx={{
              bgcolor: '#25D366',
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 800,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: '0 4px 14px rgba(37, 211, 102, 0.3)',
              '&:hover': { bgcolor: '#1ea952' },
            }}
          >
            WhatsApp
          </Button>
        </Box>

        <Grid container spacing={2.5}>
          <Grid item xs={12} sm={6}>
            <Card sx={{ p: 2.5, borderRadius: '20px', bgcolor: '#ffffff', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)', display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: 'rgba(2, 132, 199, 0.15)', color: medicalBlue, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CallIcon sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: '#64748b', textTransform: 'uppercase' }}>APPOINTMENT DESK</Typography>
                <Typography component="a" href={phoneHref || '#'} sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', textDecoration: 'none' }}>{config.phone}</Typography>
              </Box>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Card sx={{ p: 2.5, borderRadius: '20px', bgcolor: '#ffffff', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)', display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: 'rgba(2, 132, 199, 0.15)', color: medicalBlue, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <EmailIcon sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: '#64748b', textTransform: 'uppercase' }}>CLINIC EMAIL</Typography>
                <Typography component="a" href={emailHref || '#'} sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', textDecoration: 'none' }}>{config.email}</Typography>
              </Box>
            </Card>
          </Grid>
          <Grid item xs={12}>
            <Card sx={{ p: 2.5, borderRadius: '20px', bgcolor: '#ffffff', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)', display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: 'rgba(2, 132, 199, 0.15)', color: medicalBlue, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <LocationOnIcon sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: '#64748b', textTransform: 'uppercase' }}>CLINIC ADDRESS</Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a' }}>{[config.address, config.city, config.state].filter(Boolean).join(', ')}</Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ borderRadius: '24px', overflow: 'hidden', height: 280, border: '1px solid #e2e8f0' }}>
          <Box component="iframe" title="Clinic Location" src={`https://maps.google.com/maps?q=${encodeURIComponent(`${config.businessName} ${config.address} ${config.city}`)}&t=&z=14&ie=UTF8&iwloc=&output=embed`} width="100%" height="100%" style={{ border: 0 }} loading="lazy" />
        </Card>

        <Card id="gx-sec-about" sx={{ p: { xs: 3, md: 4 }, borderRadius: '24px', bgcolor: '#ffffff', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)' }}>
          <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', color: '#0f172a', mb: 2 }}>About Our Medical Practice</Typography>
          <Typography sx={{ color: '#334155', fontSize: '0.92rem', lineHeight: 1.75 }}>{config.about}</Typography>
        </Card>

        <Box id="gx-sec-services">
          <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#0f172a', mb: 2.5 }}>Medical & Healthcare Treatments</Typography>
          <Grid container spacing={2.5}>
            {config.services.map((service, idx) => (
              <Grid item xs={12} sm={6} md={3} key={service.title}>
                <Card sx={{ height: '100%', borderRadius: '20px', bgcolor: '#ffffff', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s ease, boxShadow 0.2s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 30px rgba(0,0,0,0.08)' } }}>
                  <Box component="img" src={service.image || DEFAULT_SERVICE_IMAGES[idx % DEFAULT_SERVICE_IMAGES.length]} alt={service.title} sx={{ width: '100%', height: 180, objectFit: 'cover' }} />
                  <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a', mb: 0.8 }}>{service.title}</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.8rem', lineHeight: 1.5, flexGrow: 1 }}>{service.description || 'Expert clinical treatment provided by board certified specialists.'}</Typography>
                    {service.price && <Typography sx={{ mt: 1.5, fontWeight: 900, color: medicalBlue, fontSize: '0.9rem' }}>{service.price}</Typography>}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box id="gx-sec-gallery">
          <Typography sx={{ fontWeight: 900, fontSize: '1.5rem', color: '#0f172a', mb: 2.5 }}>Clinic Infrastructure & Patient Care</Typography>
          <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 1, '&::-webkit-scrollbar': { height: 8 } }}>
            {galleryToRender.map((imgUrl, i) => (
              <Card key={i} onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }} sx={{ minWidth: { xs: 180, sm: 240 }, borderRadius: '18px', overflow: 'hidden', height: 160, bgcolor: '#ffffff', boxShadow: '0 4px 14px rgba(0,0,0,0.05)', flexShrink: 0, position: 'relative', cursor: 'pointer', '&:hover .lightbox-overlay': { opacity: 1 } }}>
                <Box component="img" src={imgUrl} alt={`Clinic photo ${i + 1}`} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <Box className="lightbox-overlay" sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(15, 23, 42, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', opacity: 0, transition: 'opacity 0.2s ease' }}>
                  <ZoomInIcon fontSize="medium" />
                </Box>
              </Card>
            ))}
          </Box>
        </Box>

        <Box id="gx-sec-payment">
          <BankDetailsCard />
        </Box>

        <Card id="gx-sec-enquiry" sx={{ p: { xs: 3, md: 4 }, borderRadius: '24px', bgcolor: '#ffffff', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)' }}>
          <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', color: '#0f172a', mb: 2.5 }}>Book Consultation / Inquiry</Typography>
          {submitted ? (
            <Box sx={{ p: 3, bgcolor: 'rgba(2, 132, 199, 0.15)', borderRadius: '16px', color: medicalBlue, fontWeight: 700 }}>Thank you! Your consultation request has been submitted. Our receptionist will contact you to confirm your slot.</Box>
          ) : (
            <Box component="form" onSubmit={handleSubmitQuote}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>PATIENT NAME *</Typography>
                  <TextField fullWidth placeholder="Patient full name" required variant="outlined" sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#f8fafc', borderRadius: '12px' } }} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>PHONE NUMBER *</Typography>
                  <TextField fullWidth placeholder="+91 XXXXX XXXXX" required variant="outlined" sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#f8fafc', borderRadius: '12px' } }} />
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>HEALTH CONCERN / REASON FOR VISIT *</Typography>
                  <TextField fullWidth multiline rows={4} placeholder="Briefly describe your symptoms or inquiry..." required variant="outlined" sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#f8fafc', borderRadius: '12px' } }} />
                </Grid>
                <Grid item xs={12}>
                  <Button type="submit" fullWidth variant="contained" startIcon={<SendIcon />} sx={{ bgcolor: medicalBlue, color: '#ffffff', borderRadius: '999px', py: 1.2, fontWeight: 800, fontSize: '0.88rem', textTransform: 'none', boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)', '&:hover': { bgcolor: '#0369a1' } }}>Request Medical Slot</Button>
                </Grid>
              </Grid>
            </Box>
          )}
        </Card>
      </Container>
      <MiniSiteBottomNav />
      <GalleryLightboxModal open={lightboxOpen} images={galleryToRender} currentIndex={lightboxIndex} onClose={() => setLightboxOpen(false)} onNavigate={setLightboxIndex} />
    </Box>
  );
}
