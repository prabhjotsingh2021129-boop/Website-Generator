import AddIcon from '@mui/icons-material/Add';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageIcon from '@mui/icons-material/Language';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PublicIcon from '@mui/icons-material/Public';
import ShareIcon from '@mui/icons-material/Share';
import StorefrontIcon from '@mui/icons-material/Storefront';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { Box, Button, Card, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@templates/_shared/context/SiteConfigContext';
import { safeLinkUrl } from '@/utils/safeUrl';

const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800';

export default function App() {
  const config = useSiteConfig();
  const cyanNeon = '#06b6d4';
  const meta = (config.templateMeta ?? {}) as Record<string, string | undefined>;
  const designationLabel = meta.designationLabel || 'CYBER ARCHITECT';
  const aboutLabel = meta.aboutLabel || 'ABOUT';
  const followLabel = meta.followLabel || 'FOLLOW & REVIEW US';
  const shareButtonLabel = meta.shareButtonLabel || 'Share';
  const saveContactButtonLabel = meta.saveContactButtonLabel || 'Save Contact';
  const callButtonLabel = meta.callButtonLabel || 'Call Now';
  const whatsappButtonLabel = meta.whatsappButtonLabel || 'WhatsApp';
  const emailButtonLabel = meta.emailButtonLabel || 'Mail';
  const directionsButtonLabel = meta.directionsButtonLabel || 'Get Directions';
  const profileButtonLabel = meta.profileButtonLabel || 'Digital business profile';
  const websiteButtonLabel = meta.websiteButtonLabel || 'Website';
  const linkedinButtonLabel = meta.linkedinButtonLabel || 'LinkedIn';
  const profileUrl = meta.profileUrl;
  const websiteUrl = meta.websiteUrl;
  const linkedinUrl = meta.linkedinUrl;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: config.businessName,
        text: `${config.ownerName} - ${config.businessName}`,
        url: window.location.href,
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const pillButtonStyle = {
    justifyContent: 'flex-start',
    borderRadius: '999px',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    color: '#e0f2fe',
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    textTransform: 'none',
    fontWeight: 600,
    fontSize: '0.75rem',
    py: 0.8,
    px: 1.4,
    width: '100%',
    height: '38px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      borderColor: cyanNeon,
      backgroundColor: 'rgba(6, 182, 212, 0.15)',
      color: '#ffffff',
      boxShadow: '0 0 12px rgba(6, 182, 212, 0.3)',
      transform: 'translateY(-1px)',
    },
    '& .MuiButton-startIcon': {
      mr: 0.8,
      ml: -0.2,
    },
  };

  const addressText = [config.businessName, config.address, config.city, config.state]
    .filter(Boolean)
    .join(' • ');

  const phoneHref = config.phone ? `tel:${config.phone}` : undefined;
  const whatsappHref = config.whatsapp
    ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}`
    : undefined;
  const emailHref = config.email ? `mailto:${config.email}` : undefined;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 3, md: 6 },
        px: { xs: 2, sm: 3 },
        background: 'radial-gradient(circle at 50% 0%, rgba(6, 182, 212, 0.18), transparent 50%), #070a12',
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ display: 'flex', justifyContent: 'center' }}>
        <Card
          sx={{
            maxWidth: 940,
            width: '100%',
            borderRadius: '28px',
            overflow: 'hidden',
            bgcolor: '#0b0f19',
            color: '#ffffff',
            boxShadow: '0 25px 50px -12px rgba(6, 182, 212, 0.25)',
            border: '1px solid rgba(6, 182, 212, 0.4)',
          }}
        >
          <Grid container>
            {/* Left Photo & Profile Column */}
            <Grid item xs={12} md={4.8}>
              <Box
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  minHeight: { xs: 400, md: 540 },
                  height: '100%',
                  overflow: 'hidden',
                  bgcolor: '#040711',
                }}
              >
                {/* Hero / Owner Profile Image */}
                <Box
                  component="img"
                  src={config.heroImageUrl || DEFAULT_HERO_IMAGE}
                  alt={config.ownerName}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                  }}
                />

                {/* Smooth Dark Gradient Transition overlay */}
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(11,15,25,0) 0%, rgba(11,15,25,0.3) 25%, rgba(11,15,25,0.85) 60%, #0b0f19 88%)',
                    zIndex: 1,
                  }}
                />

                {/* Owner Details at Bottom */}
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 2,
                    p: { xs: 2.5, sm: 3 },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                  }}
                >
                  {/* Tag Pill */}
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.6,
                      bgcolor: 'rgba(6, 182, 212, 0.15)',
                      color: cyanNeon,
                      border: '1px solid rgba(6, 182, 212, 0.4)',
                      px: 1.5,
                      py: 0.4,
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      mb: 1.2,
                      boxShadow: '0 0 10px rgba(6, 182, 212, 0.25)',
                    }}
                  >
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: cyanNeon }} />
                    {designationLabel}
                  </Box>

                  {/* Owner Name */}
                  <Typography
                    sx={{
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontWeight: 700,
                      fontSize: { xs: '1.8rem', md: '2.1rem' },
                      color: '#ffffff',
                      lineHeight: 1.25,
                      mb: 1.2,
                    }}
                  >
                    {config.ownerName}
                  </Typography>

                  {/* Business Sub-label */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 26,
                        height: 26,
                        borderRadius: '7px',
                        bgcolor: cyanNeon,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#0b0f19',
                        flexShrink: 0,
                      }}
                    >
                      <StorefrontIcon sx={{ fontSize: 16 }} />
                    </Box>
                    <Typography sx={{ fontWeight: 600, fontSize: '0.85rem', color: '#94a3b8' }}>
                      {config.businessName}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Right Information & Action Links Column */}
            <Grid item xs={12} md={7.2}>
              <Box
                sx={{
                  p: { xs: 2.5, sm: 3.5, md: 4 },
                  bgcolor: '#0b0f19',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                {/* About Section */}
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.6,
                    bgcolor: 'rgba(6, 182, 212, 0.15)',
                    color: cyanNeon,
                    border: '1px solid rgba(6, 182, 212, 0.4)',
                    px: 1.5,
                    py: 0.4,
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    mb: 1.2,
                    alignSelf: 'flex-start',
                  }}
                >
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: cyanNeon }} />
                  {aboutLabel}
                </Box>

                <Typography sx={{ color: '#94a3b8', fontSize: '0.86rem', lineHeight: 1.65, mb: 2.8 }}>
                  {config.about}
                </Typography>

                {/* Action Buttons Row */}
                <Grid container spacing={1.5} sx={{ mb: 3 }}>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="contained"
                      component="a"
                      href={phoneHref || '#'}
                      startIcon={<AddIcon />}
                      sx={{
                        bgcolor: cyanNeon,
                        color: '#0b0f19',
                        borderRadius: '12px',
                        py: 1.2,
                        fontWeight: 800,
                        fontSize: '0.88rem',
                        textTransform: 'none',
                        boxShadow: '0 0 16px rgba(6, 182, 212, 0.4)',
                        '&:hover': { bgcolor: '#0891b2', color: '#ffffff' },
                      }}
                    >
                      {saveContactButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={handleShare}
                      startIcon={<ShareIcon />}
                      sx={{
                        borderColor: cyanNeon,
                        color: cyanNeon,
                        '&:hover': {
                          borderColor: cyanNeon,
                          bgcolor: 'rgba(6, 182, 212, 0.12)',
                        },
                        borderRadius: '12px',
                        py: 1.2,
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        textTransform: 'none',
                      }}
                    >
                      {shareButtonLabel}
                    </Button>
                  </Grid>
                </Grid>

                {/* Follow & Review Us Section */}
                <Typography
                  sx={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: cyanNeon,
                    mb: 1.8,
                    textTransform: 'uppercase',
                  }}
                >
                  {followLabel}
                </Typography>

                {/* Grid of Contact & Social Links */}
                <Grid container spacing={1.2}>
                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={phoneHref || '#'}
                      startIcon={<CallIcon sx={{ color: cyanNeon, fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      {callButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={whatsappHref || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<WhatsAppIcon sx={{ color: '#25D366', fontSize: 17 }} />}
                      sx={{
                        ...pillButtonStyle,
                        color: '#10b981',
                      }}
                    >
                      {whatsappButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={emailHref || '#'}
                      startIcon={<EmailIcon sx={{ color: '#ea4335', fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      {emailButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={safeLinkUrl(config.googleMapsLink) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<LocationOnIcon sx={{ color: '#ea4335', fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      {directionsButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={profileUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<PublicIcon sx={{ color: cyanNeon, fontSize: 17 }} />}
                      sx={{
                        ...pillButtonStyle,
                        fontSize: '0.71rem',
                      }}
                    >
                      {profileButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={websiteUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<LanguageIcon sx={{ color: '#38bdf8', fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      {websiteButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={safeLinkUrl(config.social?.instagram) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<InstagramIcon sx={{ color: '#e4405f', fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      Instagram
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={safeLinkUrl(config.social?.facebook) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<FacebookIcon sx={{ color: '#3b82f6', fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      Facebook
                    </Button>
                  </Grid>

                  <Grid item xs={12} sm={4}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={linkedinUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<LinkedInIcon sx={{ color: '#0a66c2', fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      {linkedinButtonLabel}
                    </Button>
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={safeLinkUrl(config.social?.youtube) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<YouTubeIcon sx={{ color: '#ff0000', fontSize: 17 }} />}
                      sx={pillButtonStyle}
                    >
                      Youtube
                    </Button>
                  </Grid>

                  {/* Full Address Location Pill */}
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      component="a"
                      href={safeLinkUrl(config.googleMapsLink) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<LocationOnIcon sx={{ color: '#94a3b8', fontSize: 17 }} />}
                      sx={{
                        ...pillButtonStyle,
                        color: '#cbd5e1',
                        fontWeight: 500,
                        fontSize: '0.78rem',
                        height: 'auto',
                        minHeight: '38px',
                        py: 0.8,
                        whiteSpace: 'normal',
                      }}
                    >
                      {addressText}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </Box>
  );
}
