import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  alpha,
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
          bgcolor: trigger ? alpha('#f8f7f3', 0.96) : alpha('#f8f7f3', 0.75),
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(11, 23, 41, 0.08)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          pt: trigger ? 0 : 1.5,
          zIndex: 1100,
          boxShadow: trigger ? '0 18px 36px -28px rgba(11, 23, 41, 0.35)' : 'none',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', height: trigger ? 72 : 88, transition: 'height 0.4s ease' }}>
            <Typography 
              variant="h5"
              fontWeight={800} 
              sx={{ 
                color: '#0B1729', 
                letterSpacing: '-0.02em',
                fontSize: { xs: '1.15rem', sm: '1.35rem', md: trigger ? '1.55rem' : '1.75rem' },
                transition: 'all 0.3s',
                maxWidth: { xs: '70vw', md: 'none' },
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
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
                      opacity: 0.84,
                      fontSize: '0.93rem',
                      py: 0.4,
                      px: 0.7,
                      minWidth: 'auto',
                      borderRadius: 999,
                      '&:hover': { opacity: 1, bgcolor: alpha('#0B1729', 0.06), transform: 'translateY(-1px)' }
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
                    px: 3.2,
                    py: 1.2,
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    boxShadow: '0 12px 24px -12px rgba(255, 92, 57, 0.65)',
                    '&:hover': {
                      boxShadow: '0 16px 26px -10px rgba(255, 92, 57, 0.55)',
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
          <Drawer
            anchor="right"
            open={mobile && open}
            onClose={() => setOpen(false)}
            PaperProps={{
              sx: {
                width: 300,
                p: 2,
                bgcolor: '#f8f7f3',
                backgroundImage: 'none',
              },
            }}
          >
            <Stack spacing={1.2} sx={{ mt: 6 }}>
              {links.map((l) => (
                <Button
                  key={l.href}
                  sx={{
                    color: '#0B1729',
                    justifyContent: 'flex-start',
                    fontSize: '0.95rem',
                    py: 1.2,
                    px: 1.2,
                    borderRadius: 2,
                    '&:hover': { bgcolor: alpha('#0B1729', 0.06) },
                  }}
                  href={l.href}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Button>
              ))}
              <Button
                variant="contained"
                href={whatsappLink(wa, 'Hi, I would like to know more.')}
                onClick={() => setOpen(false)}
                sx={{ mt: 1, borderRadius: 999, py: 1.2 }}
              >
                Contact Us
              </Button>
            </Stack>
          </Drawer>
        </Container>
      </AppBar>
    </>
  );
}
