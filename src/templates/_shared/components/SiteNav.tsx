import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
  useScrollTrigger,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { whatsappLink } from '../utils/links';
import { TopMarquee } from './TopMarquee';

interface NavLink {
  label: string;
  href: string;
}

export function SiteNav({ links }: { links: NavLink[] }) {
  const config = useSiteConfig();
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });
  const wa = config.whatsapp || config.phone;

  return (
    <>
      <TopMarquee />
      <AppBar 
        position="sticky" 
        elevation={0}
        sx={{ 
          top: 0,
          bgcolor: trigger ? 'rgba(253, 251, 247, 0.95)' : 'rgba(253, 251, 247, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(11, 23, 41, 0.05)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          pt: trigger ? 0 : 2,
          zIndex: 1100,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', height: trigger ? 70 : 90, transition: 'height 0.4s ease' }}>
            <Typography 
              variant="h4" 
              fontWeight={800} 
              sx={{ 
                color: '#0B1729', 
                letterSpacing: '-0.02em',
                transition: 'all 0.3s'
              }}
            >
              {config.businessName}
            </Typography>
            {!mobile && (
              <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                {links.map((link) => (
                  <Button 
                    key={link.href} 
                    href={link.href} 
                    sx={{ 
                      color: '#0B1729', 
                      fontWeight: 600, 
                      opacity: 0.8,
                      fontSize: '1rem',
                      p: 0,
                      minWidth: 'auto',
                      '&:hover': { opacity: 1, bgcolor: 'transparent', transform: 'translateY(-2px)' }
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
                <Button 
                  variant="contained" 
                  color="primary"
                  href={whatsappLink(wa, 'Hi, I would like to know more.')}
                  sx={{ 
                    ml: 2, 
                    borderRadius: '100px', 
                    px: 4, 
                    py: 1.5,
                    fontWeight: 700,
                    boxShadow: '0 4px 14px 0 rgba(255, 92, 57, 0.39)',
                    '&:hover': {
                      boxShadow: '0 6px 20px rgba(255, 92, 57, 0.23)',
                    }
                  }}
                >
                  Contact Us
                </Button>
              </Box>
            )}
            {mobile && (
              <IconButton sx={{ color: '#0B1729' }} onClick={() => setOpen(!open)} aria-label="menu">
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
          {mobile && open && (
            <Box sx={{ pb: 2, display: 'flex', flexDirection: 'column', gap: 1, bgcolor: 'background.paper', px: 2, borderRadius: 2 }}>
              {links.map((l) => (
                <Button key={l.href} sx={{ color: '#0B1729', justifyContent: 'flex-start' }} href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </Button>
              ))}
            </Box>
          )}
        </Container>
      </AppBar>
    </>
  );
}
