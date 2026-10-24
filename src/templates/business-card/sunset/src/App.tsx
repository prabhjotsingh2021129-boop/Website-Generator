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
  const primaryColor = config.primaryColor || '#f97316';
  const secondaryColor = config.secondaryColor || '#e11d48';
  const accentDeep = secondaryColor;
  const sunsetGradient = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 50%, ${accentDeep} 100%)`;
  const meta = (config.templateMeta ?? {}) as Record<string, string | undefined>;
  const designationLabel = meta.designationLabel || 'CREATIVE STRATEGIST';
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
    borderColor: '#e2e8f0',
    color: '#0f172a',
    backgroundColor: '#ffffff',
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
      borderColor: primaryColor,
      backgroundColor: '#fff7ed',
      boxShadow: `0 4px 12px ${primaryColor}26`,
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
        background:
          `radial-gradient(circle at 0% 0%, ${primaryColor}26, transparent 50%), radial-gradient(circle at 100% 100%, ${secondaryColor}26, transparent 50%), #fafaf9`,
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ display: 'flex', justifyContent: 'center' }}>
        <Card
          sx={{
            maxWidth: 940,
            width: '100%',
            borderRadius: '28px',
            overflow: 'hidden',
            bgcolor: '#ffffff',
            boxShadow: `0 25px 50px -12px ${secondaryColor}26`,
            border: `1px solid ${primaryColor}40`,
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
                  bgcolor: `${primaryColor}14`,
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

                {/* Smooth White Gradient Transition overlay */}
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 25%, rgba(255,255,255,0.85) 60%, #ffffff 88%)',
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
                      background: sunsetGradient,
                      color: '#ffffff',
                      px: 1.5,
                      py: 0.4,
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      mb: 1.2,
                      boxShadow: `0 4px 12px ${primaryColor}4d`,
                    }}
                  >
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#ffffff' }} />
                    {designationLabel}
                  </Box>

                  {/* Owner Name */}
                  <Typography
                    sx={{
                      fontFamily: '"Plus Jakarta Sans", sans-serif',
                      fontWeight: 800,
                      fontSize: { xs: '1.8rem', md: '2.1rem' },
                      color: '#0f172a',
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
                        background: sunsetGradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        flexShrink: 0,
                      }}
                    >
                      <StorefrontIcon sx={{ fontSize: 16 }} />
                    </Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: '#475569' }}>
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
                  bgcolor: '#ffffff',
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
                    bgcolor: `${primaryColor}14`,
                    color: secondaryColor,
                    border: `1px solid ${primaryColor}4d`,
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
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: secondaryColor }} />
                  {aboutLabel}
                </Box>

                <Typography sx={{ color: '#475569', fontSize: '0.86rem', lineHeight: 1.65, mb: 2.8 }}>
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
                        background: sunsetGradient,
                        color: '#ffffff',
                        borderRadius: '12px',
                        py: 1.2,
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        textTransform: 'none',
                        boxShadow: `0 4px 14px ${primaryColor}59`,
                        '&:hover': { filter: 'brightness(0.95)' },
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
                        borderColor: primaryColor,
                        color: secondaryColor,
                        '&:hover': {
                          borderColor: secondaryColor,
                          bgcolor: '#fff7ed',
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
                    color: secondaryColor,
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
                      startIcon={<CallIcon sx={{ color: '#0f172a', fontSize: 17 }} />}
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
                        color: '#059669',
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
                      startIcon={<PublicIcon sx={{ color: secondaryColor, fontSize: 17 }} />}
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
                      startIcon={<FacebookIcon sx={{ color: '#1877f2', fontSize: 17 }} />}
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
                      startIcon={<LocationOnIcon sx={{ color: '#64748b', fontSize: 17 }} />}
                      sx={{
                        ...pillButtonStyle,
                        color: '#475569',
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
