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
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800';

export default function App() {
  const config = useSiteConfig();
  const goldGradient = 'linear-gradient(135deg, #fef08a 0%, #eab308 50%, #ca8a04 100%)';
  const meta = (config.templateMeta ?? {}) as Record<string, string | undefined>;
  const designationLabel = meta.designationLabel || 'ROYAL ATELIER';
  const aboutLabel = meta.aboutLabel || 'ABOUT';
  const followLabel = meta.followLabel || 'FOLLOW & REVIEW US';
  const shareButtonLabel = meta.shareButtonLabel || 'Share';
  const saveContactButtonLabel = meta.saveContactButtonLabel || 'Save Contact';
  const callButtonLabel = meta.callButtonLabel || 'Call Now';
  const whatsappButtonLabel = meta.whatsappButtonLabel || 'WhatsApp';
  const emailButtonLabel = meta.emailButtonLabel || 'Mail';
  const directionsButtonLabel = meta.directionsButtonLabel || 'Get Directions';
  const profileButtonLabel = meta.profileButtonLabel || 'Business Profile';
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
    borderColor: 'rgba(234, 179, 8, 0.3)',
    color: '#fef08a',
    backgroundColor: 'rgba(15, 15, 15, 0.8)',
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
      borderColor: '#eab308',
      backgroundColor: 'rgba(234, 179, 8, 0.15)',
      color: '#ffffff',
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
        background: 'linear-gradient(135deg, #050505 0%, #171717 60%, #000000 100%)',
      }}
    >
      <Container maxWidth="lg" disableGutters sx={{ display: 'flex', justifyContent: 'center' }}>
        <Card
          sx={{
            maxWidth: 940,
            width: '100%',
            borderRadius: '28px',
            overflow: 'hidden',
            bgcolor: '#0a0a0a',
            color: '#ffffff',
            boxShadow: '0 30px 60px -15px rgba(234, 179, 8, 0.18)',
            border: '1px solid rgba(234, 179, 8, 0.35)',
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
                  bgcolor: '#050505',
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

                {/* Smooth Dark Gold Gradient Transition overlay */}
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.3) 25%, rgba(10,10,10,0.85) 60%, #0a0a0a 88%)',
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
                      background: goldGradient,
                      color: '#000000',
                      px: 1.5,
                      py: 0.4,
                      borderRadius: '999px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      mb: 1.2,
                      boxShadow: '0 4px 14px rgba(234, 179, 8, 0.4)',
                    }}
                  >
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#000000' }} />
                    {designationLabel}
                  </Box>

                  {/* Owner Name */}
                  <Typography
                    sx={{
                      fontFamily: '"Cinzel", "Playfair Display", serif',
                      fontWeight: 700,
                      fontSize: { xs: '1.8rem', md: '2.1rem' },
                      color: '#fef08a',
                      lineHeight: 1.25,
                      mb: 1.2,
                      letterSpacing: '0.02em',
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
                        background: goldGradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#000000',
                        flexShrink: 0,
                      }}
                    >
                      <StorefrontIcon sx={{ fontSize: 16 }} />
                    </Box>
                    <Typography sx={{ fontWeight: 600, fontSize: '0.85rem', color: '#e5e5e5' }}>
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
                  bgcolor: '#0a0a0a',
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
                    border: '1px solid rgba(234, 179, 8, 0.4)',
                    color: '#eab308',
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
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#eab308' }} />
                  {aboutLabel}
                </Box>

                <Typography sx={{ color: '#a3a3a3', fontSize: '0.86rem', lineHeight: 1.65, mb: 2.8 }}>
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
                        background: goldGradient,
                        color: '#000000',
                        borderRadius: '12px',
                        py: 1.2,
                        fontWeight: 800,
                        fontSize: '0.88rem',
                        textTransform: 'none',
                        boxShadow: '0 4px 14px rgba(234, 179, 8, 0.35)',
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
                        borderColor: '#eab308',
                        color: '#fef08a',
                        '&:hover': {
                          borderColor: '#fef08a',
                          bgcolor: 'rgba(234, 179, 8, 0.1)',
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
                    color: '#eab308',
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
                      startIcon={<CallIcon sx={{ color: '#fef08a', fontSize: 17 }} />}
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
                      title={profileButtonLabel}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<PublicIcon sx={{ color: '#eab308', fontSize: 17 }} />}
                      sx={{
                        ...pillButtonStyle,
                        fontSize: '0.73rem',
                        px: 1.2,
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
                      startIcon={<LocationOnIcon sx={{ color: '#a3a3a3', fontSize: 17 }} />}
                      sx={{
                        ...pillButtonStyle,
                        color: '#d4d4d4',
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
