import { AppBar, Box, Toolbar, Typography, Container } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';

export function AppLayout() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <AppBar position="sticky" elevation={0} sx={{ 
        bgcolor: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Box
              component="img"
              src="https://cdn-icons-png.flaticon.com/512/1055/1055644.png"
              alt="Logo"
              sx={{ width: 28, height: 28, mr: 1.5 }}
            />
            <Typography
              variant="h6"
              component={RouterLink}
              to="/"
              sx={{ 
                color: 'inherit', 
                textDecoration: 'none', 
                fontWeight: 800,
                background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              SiteGen Pro
            </Typography>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
