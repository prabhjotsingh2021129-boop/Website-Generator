import { useState } from 'react';
import { Box, Button, Paper, Stack, Tooltip } from '@mui/material';
import CallIcon from '@mui/icons-material/Call';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CollectionsIcon from '@mui/icons-material/Collections';
import SendIcon from '@mui/icons-material/Send';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import { useSiteConfig } from '@templates/_shared/context/SiteConfigContext';

export function MiniSiteBottomNav() {
  const config = useSiteConfig();
  const [activeId, setActiveId] = useState<string>('gx-sec-contact');

  const whatsappHref = config.whatsapp
    ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}`
    : undefined;

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    {
      id: 'gx-sec-contact',
      label: 'Contact',
      icon: <CallIcon fontSize="small" />,
      onClick: () => scrollToSection('gx-sec-contact'),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      icon: <WhatsAppIcon fontSize="small" sx={{ color: '#25D366' }} />,
      onClick: () => {
        if (whatsappHref) {
          window.open(whatsappHref, '_blank', 'noopener,noreferrer');
        } else {
          scrollToSection('gx-sec-contact');
        }
      },
    },
    {
      id: 'gx-sec-gallery',
      label: 'Gallery',
      icon: <CollectionsIcon fontSize="small" />,
      onClick: () => scrollToSection('gx-sec-gallery'),
    },
    {
      id: 'gx-sec-enquiry',
      label: 'Enquiry',
      icon: <SendIcon fontSize="small" />,
      onClick: () => scrollToSection('gx-sec-enquiry'),
    },
    {
      id: 'gx-sec-payment',
      label: 'Payment',
      icon: <AccountBalanceIcon fontSize="small" />,
      onClick: () => scrollToSection('gx-sec-payment'),
    },
  ];

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: { xs: 12, sm: 20 },
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1200,
        maxWidth: { xs: '94%', sm: 460 },
        width: '100%',
        px: 1,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          py: 0.75,
          px: { xs: 1, sm: 1.5 },
          borderRadius: '999px',
          bgcolor: 'rgba(15, 23, 42, 0.88)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
        }}
      >
        <Stack direction="row" spacing={0.5} justifyContent="space-around" alignItems="center">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Tooltip key={item.id} title={item.label} arrow placement="top">
                <Button
                  size="small"
                  onClick={item.onClick}
                  sx={{
                    minWidth: { xs: 58, sm: 76 },
                    py: 0.6,
                    px: { xs: 0.5, sm: 1 },
                    borderRadius: '999px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 0.3,
                    color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                    bgcolor: isActive ? 'rgba(79, 70, 229, 0.8)' : 'transparent',
                    boxShadow: isActive ? '0 4px 12px rgba(79, 70, 229, 0.4)' : 'none',
                    fontSize: { xs: '0.65rem', sm: '0.72rem' },
                    fontWeight: 700,
                    textTransform: 'none',
                    lineHeight: 1,
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      color: '#ffffff',
                      bgcolor: isActive ? '#4f46e5' : 'rgba(255, 255, 255, 0.12)',
                    },
                  }}
                >
                  {item.icon}
                  {item.label}
                </Button>
              </Tooltip>
            );
          })}
        </Stack>
      </Paper>
    </Box>
  );
}
