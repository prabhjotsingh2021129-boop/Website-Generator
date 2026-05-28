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
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { telLink, whatsappLink } from '../utils/links';

interface NavLink {
  label: string;
  href: string;
}

export function SiteNav({ links }: { links: NavLink[] }) {
  const config = useSiteConfig();
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const wa = config.whatsapp || config.phone;

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{ 
        bgcolor: 'rgba(255, 255, 255, 0.9)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          {config.logoUrl && (
            <Box
              component="img"
              src={config.logoUrl}
              alt={`${config.businessName} logo`}
              sx={{ height: 40, width: 40, objectFit: 'contain', borderRadius: 1 }}
            />
          )}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            {config.businessName}
          </Typography>
          {!mobile &&
            links.map((l) => (
              <Button key={l.href} color="inherit" href={l.href} size="small">
                {l.label}
              </Button>
            ))}
          {!mobile && (
            <>
              <Button variant="outlined" color="inherit" size="small" href={telLink(config.phone)}>
                Call
              </Button>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                href={whatsappLink(wa)}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </Button>
            </>
          )}
          {mobile && (
            <IconButton color="inherit" onClick={() => setOpen(!open)} aria-label="menu">
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
        {mobile && open && (
          <Box sx={{ pb: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
            {links.map((l) => (
              <Button key={l.href} color="inherit" href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Button>
            ))}
          </Box>
        )}
      </Container>
    </AppBar>
  );
}
