import { useState } from 'react';
import { AppBar, Box, Toolbar, Typography, Container, Button, Stack } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { AuthModal } from '@/features/auth/AuthModal';

export function AppLayout() {
  const { user, logout } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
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
            <Stack direction="row" spacing={1} sx={{ ml: 'auto' }}>
              {user && (
                <Button component={RouterLink} to="/dashboard/my-websites" color="inherit" size="small">
                  My Websites
                </Button>
              )}
              {user ? (
                <Button color="inherit" size="small" onClick={() => void logout()}>
                  Logout
                </Button>
              ) : (
                <>
                  <Button color="inherit" size="small" onClick={() => setAuthOpen(true)}>
                    Sign In
                  </Button>
                  <Button variant="contained" size="small" onClick={() => setAuthOpen(true)}>
                    Sign Up
                  </Button>
                </>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </Box>
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => setAuthOpen(false)}
      />
    </Box>
  );
}
