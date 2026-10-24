import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { useAuth } from './AuthContext';

/**
 * Hides admin screens from non-admins.
 *
 * Presentation only: the admin API routes are protected server-side by requireAuth +
 * requireAdmin, so forcing this route still yields 403s. When the server's verdict
 * could not be fetched the route offers a retry instead of redirecting, so a slow or
 * briefly unreachable backend does not look like a revoked account.
 */
export function AdminRoute({ children }: { children: JSX.Element }) {
  const { user, adminStatus, refreshAdminStatus, loading } = useAuth();
  const [retrying, setRetrying] = useState(false);

  if (loading) {
    return (
      <Box sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }
  if (!user) return <Navigate to="/" replace />;
  if (adminStatus === 'no') return <Navigate to="/dashboard/my-projects" replace />;

  if (adminStatus === 'unknown') {
    return (
      <Stack spacing={2} alignItems="center" sx={{ py: 8 }}>
        <Typography variant="body1" color="text.secondary">
          We could not confirm your access level. Check your connection and try again.
        </Typography>
        <Button
          variant="contained"
          disabled={retrying}
          onClick={async () => {
            setRetrying(true);
            try {
              await refreshAdminStatus();
            } finally {
              setRetrying(false);
            }
          }}
        >
          {retrying ? 'Checking…' : 'Try again'}
        </Button>
      </Stack>
    );
  }

  return children;
}
