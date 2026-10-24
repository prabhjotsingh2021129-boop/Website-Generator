import { useRef, useState } from 'react';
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
import SendIcon from '@mui/icons-material/Send';
import ShareIcon from '@mui/icons-material/Share';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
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
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1400';

const DEFAULT_SERVICE_IMAGES = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=600',
];

const DEFAULT_GALLERY = [
  'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1542744094-3a3172720177?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600',
];

export default function App() {
  const config = useSiteConfig();
  const primaryColor = config.primaryColor || '#0f172a';
  const secondaryColor = config.secondaryColor || '#00a859';
  const [upiCopied, setUpiCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const meta = (config.templateMeta ?? {}) as Record<string, string | undefined>;
  const aboutSectionTitle = meta.aboutSectionTitle || 'About Us';
  const servicesSectionTitle = meta.servicesSectionTitle || 'Our Digital Solution';
  const gallerySectionTitle = meta.gallerySectionTitle || 'Gallery';
  const galleryBadgeLabel = meta.galleryBadgeLabel || 'PHOTOS';
  const paymentSectionBadge = meta.paymentSectionBadge || 'PAYMENT';
  const paymentSectionTitle = meta.paymentSectionTitle || 'Bank Details';
  const bankNameLabel = meta.bankNameLabel || 'BANK NAME';
  const bankName = meta.bankName || 'Bank Of Baroda';
  const accountHolderLabel = meta.accountHolderLabel || 'ACCOUNT HOLDER';
  const accountTypeLabel = meta.accountTypeLabel || 'ACCOUNT TYPE';
  const accountType = meta.accountType || 'Current Account';
  const accountNumberLabel = meta.accountNumberLabel || 'ACCOUNT NUMBER';
  const accountNumber = meta.accountNumber || '78450200002946';
  const ifscCodeLabel = meta.ifscCodeLabel || 'IFSC CODE';
  const ifscCode = meta.ifscCode || 'BARB0VJMLUD';
  const quoteSectionTitle = meta.quoteSectionTitle || 'Get a Quote';
  const quoteSuccessMessage =
    meta.quoteSuccessMessage ||
    'Thank you! Your message has been sent successfully. We will get back to you shortly.';
  const quoteSubmitLabel = meta.quoteSubmitLabel || 'Send Message';
  const galleryToRender = (config.galleryImages ?? DEFAULT_GALLERY).filter(Boolean);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [isDraggingGallery, setIsDraggingGallery] = useState(false);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);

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

  const startGalleryDrag = (clientX: number) => {
    if (!galleryRef.current) return;
    setIsDraggingGallery(true);
    dragStartX.current = clientX;
    dragStartScrollLeft.current = galleryRef.current.scrollLeft;
  };

  const moveGalleryDrag = (clientX: number) => {
    if (!isDraggingGallery || !galleryRef.current) return;
    const delta = clientX - dragStartX.current;
    galleryRef.current.scrollLeft = dragStartScrollLeft.current - delta;
  };

  const stopGalleryDrag = () => setIsDraggingGallery(false);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 2, md: 5 },
        px: { xs: 1.5, sm: 3 },
        background: `radial-gradient(${secondaryColor}33 1.5px, transparent 1.5px), ${primaryColor}12`,
        backgroundSize: '22px 22px',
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
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.06)',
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
            {/* Subtle Gradient Overlay */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.3) 100%)',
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
              bgcolor: 'rgba(255, 255, 255, 0.92)',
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
              {/* Circular Logo Badge */}
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  bgcolor: '#ffffff',
                  border: '3px solid #ffffff',
                  boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: secondaryColor,
                  flexShrink: 0,
                  overflow: 'hidden',
                }}
              >
                {config.logoUrl ? (
                  <Box
                    component="img"
                    src={config.logoUrl}
                    alt={`${config.businessName} logo`}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <TrendingUpIcon sx={{ fontSize: 38 }} />
                )}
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
                    color: '#475569',
                    mt: 0.3,
                  }}
                >
                  {config.tagline || 'Powered By Eadds Digital'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.78rem',
                    color: '#64748b',
                    mt: 0.2,
                  }}
                >
                  {config.about ? `${config.about.slice(0, 55)}...` : 'Digital Services Agency'}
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
                  color: '#3b82f6',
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
              bgcolor: primaryColor,
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: `0 4px 14px ${primaryColor}40`,
              '&:hover': { filter: 'brightness(0.9)' },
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
              bgcolor: secondaryColor,
              color: '#ffffff',
              borderRadius: '999px',
              px: 2.5,
              py: 1,
              fontWeight: 700,
              fontSize: '0.82rem',
              textTransform: 'none',
              boxShadow: `0 4px 14px ${secondaryColor}40`,
              '&:hover': { filter: 'brightness(0.95)' },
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
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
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
                  bgcolor: `${secondaryColor}1f`,
                  color: secondaryColor,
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
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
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
                  bgcolor: `${secondaryColor}1f`,
                  color: secondaryColor,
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
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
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
                  bgcolor: `${secondaryColor}1f`,
                  color: secondaryColor,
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
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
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
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: '1.6rem', color: '#0f172a', mb: 2 }}>
            {aboutSectionTitle}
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

        {/* OUR DIGITAL SOLUTION (SERVICES GRID) */}
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#0f172a', mb: 2.5 }}>
            {servicesSectionTitle}
          </Typography>

          <Grid container spacing={2.5}>
            {config.services.map((service, idx) => (
              <Grid item xs={12} sm={6} md={3} key={service.title}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: '20px',
                    bgcolor: '#ffffff',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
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
                      {service.description || 'Professional digital service designed to help your business grow.'}
                    </Typography>
                    {service.price && (
                      <Typography sx={{ mt: 1.5, fontWeight: 800, color: secondaryColor, fontSize: '0.9rem' }}>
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
            <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#0f172a' }}>
              {gallerySectionTitle}
            </Typography>
            <Box
              sx={{
                bgcolor: '#e2e8f0',
                color: '#475569',
                px: 1.2,
                py: 0.3,
                borderRadius: '6px',
                fontSize: '0.7rem',
                fontWeight: 700,
              }}
            >
              📷 {galleryBadgeLabel}
            </Box>
          </Box>

          <Box
            ref={galleryRef}
            onMouseDown={(e) => startGalleryDrag(e.clientX)}
            onMouseMove={(e) => moveGalleryDrag(e.clientX)}
            onMouseUp={stopGalleryDrag}
            onMouseLeave={stopGalleryDrag}
            onTouchStart={(e) => startGalleryDrag(e.touches[0]?.clientX ?? 0)}
            onTouchMove={(e) => moveGalleryDrag(e.touches[0]?.clientX ?? 0)}
            onTouchEnd={stopGalleryDrag}
            sx={{
              display: 'flex',
              gap: 2,
              overflowX: 'auto',
              pb: 1,
              cursor: isDraggingGallery ? 'grabbing' : 'grab',
              userSelect: 'none',
              scrollSnapType: 'x mandatory',
              '&::-webkit-scrollbar': { height: 8 },
            }}
          >
            {galleryToRender.map((imgUrl, i) => (
              <Card
                key={i}
                sx={{
                  minWidth: { xs: 170, sm: 220 },
                  borderRadius: '16px',
                  overflow: 'hidden',
                  height: 140,
                  boxShadow: '0 4px 14px rgba(0,0,0,0.05)',
                  scrollSnapAlign: 'start',
                  flexShrink: 0,
                }}
              >
                <Box
                  component="img"
                  src={imgUrl}
                  alt={`Gallery ${i + 1}`}
                  draggable={false}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Card>
            ))}
          </Box>

          {/* Pagination Dots */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.8, mt: 2 }}>
            {[0, 1, 2, 3, 4].map((dot) => (
              <Box
                key={dot}
                sx={{
                  width: dot === 0 ? 20 : 8,
                  height: 8,
                  borderRadius: '999px',
                  bgcolor: dot === 0 ? secondaryColor : '#cbd5e1',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Box>
        </Box>

        {/* PAYMENT & BANK DETAILS SECTION */}
        <Card
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: '#ffffff',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              bgcolor: `${secondaryColor}1f`,
              color: secondaryColor,
              px: 1.4,
              py: 0.3,
              borderRadius: '999px',
              fontSize: '0.7rem',
              fontWeight: 700,
              mb: 1,
            }}
          >
            {paymentSectionBadge}
          </Box>
          <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#0f172a', mb: 2.5 }}>
            {paymentSectionTitle}
          </Typography>

          {/* Bank Info Cards Grid */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  {bankNameLabel}
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  {bankName}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  {accountHolderLabel}
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  {config.businessName}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  {accountTypeLabel}
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  {accountType}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  {accountNumberLabel}
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  {accountNumber}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ p: 2, borderRadius: '14px', border: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  {ifscCodeLabel}
                </Typography>
                <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', mt: 0.3 }}>
                  {ifscCode}
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* UPI QR Code Box */}
          <Box
            sx={{
              p: { xs: 2.5, sm: 3 },
              borderRadius: '20px',
              bgcolor: '#eaf7f2',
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
              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: secondaryColor }}>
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
                  borderColor: secondaryColor,
                  color: secondaryColor,
                  borderRadius: '999px',
                  px: 2,
                  py: 0.6,
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  textTransform: 'none',
                  '&:hover': { bgcolor: `${secondaryColor}1a` },
                }}
              >
                {upiCopied ? 'Copied!' : 'Copy UPI ID'}
              </Button>
            </Box>
          </Box>
        </Card>

        {/* GET A QUOTE FORM SECTION */}
        <Card
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '24px',
            bgcolor: '#ffffff',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)',
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: '1.6rem', color: '#0f172a', mb: 2.5 }}>
            {quoteSectionTitle}
          </Typography>

          {submitted ? (
            <Box sx={{ p: 3, bgcolor: `${secondaryColor}1f`, borderRadius: '16px', color: secondaryColor, fontWeight: 700 }}>
              {quoteSuccessMessage}
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmitQuote}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0f172a', mb: 0.8 }}>
                    FULL NAME *
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Your name"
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
                    placeholder="you@example.com"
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
                    MESSAGE *
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="How can we help you?"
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
                    variant="outlined"
                    startIcon={<SendIcon />}
                    sx={{
                      borderColor: '#e2e8f0',
                      color: '#0f172a',
                      borderRadius: '999px',
                      py: 1.2,
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      textTransform: 'none',
                      bgcolor: '#ffffff',
                      '&:hover': {
                        bgcolor: '#f8fafc',
                        borderColor: '#0f172a',
                      },
                    }}
                  >
                    {quoteSubmitLabel}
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
