import {
  Box,
  CircularProgress,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import LinkIcon from '@mui/icons-material/Link';
import LockIcon from '@mui/icons-material/Lock';
import type { IUseProjectSlugResult, TProjectSlugStatus } from '@/hooks/useProjectSlug';

interface IProjectSlugFieldProps {
  slugState: IUseProjectSlugResult;
}

function StatusHint({ status, errorMessage }: { status: TProjectSlugStatus; errorMessage: string | null }) {
  if (status === 'checking') {
    return (
      <Stack direction="row" spacing={0.75} alignItems="center">
        <CircularProgress size={14} />
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          Checking availability…
        </Typography>
      </Stack>
    );
  }

  if (status === 'available') {
    return (
      <Stack direction="row" spacing={0.75} alignItems="center">
        <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main' }} />
        <Typography variant="caption" color="success.main" fontWeight={700}>
          Available
        </Typography>
      </Stack>
    );
  }

  if (status === 'locked') {
    return (
      <Stack direction="row" spacing={0.75} alignItems="center">
        <LockIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          URL locked after payment
        </Typography>
      </Stack>
    );
  }

  if (status === 'check_failed') {
    return (
      <Stack direction="row" spacing={0.75} alignItems="center">
        <ErrorOutlineIcon sx={{ fontSize: 16, color: 'warning.main' }} />
        <Typography variant="caption" color="warning.main" fontWeight={600}>
          {errorMessage}
        </Typography>
      </Stack>
    );
  }

  if (errorMessage) {
    return (
      <Stack direction="row" spacing={0.75} alignItems="center">
        <ErrorOutlineIcon sx={{ fontSize: 16, color: 'error.main' }} />
        <Typography variant="caption" color="error.main" fontWeight={600}>
          {errorMessage}
        </Typography>
      </Stack>
    );
  }

  return null;
}

/**
 * URL slug picker shown before publish/payment with live availability feedback.
 *
 * @param {IProjectSlugFieldProps} props - Component props
 * @returns {JSX.Element} Slug input field
 */
export function ProjectSlugField({ slugState }: IProjectSlugFieldProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { displaySlug, setSlug, status, errorMessage } = slugState;
  const isLocked = status === 'locked';
  const hostPrefix = `${window.location.host}/site/`;
  const showFormatError = status === 'taken' || status === 'reserved' || status === 'invalid';

  return (
    <Box
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: '1px solid',
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
        bgcolor: isDark ? 'rgba(0,0,0,0.25)' : 'rgba(248,250,252,0.9)',
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
        <LinkIcon fontSize="small" color="primary" />
        <Typography variant="subtitle2" fontWeight={800}>
          Your live website URL
        </Typography>
      </Stack>

      <TextField
        fullWidth
        size="small"
        value={displaySlug}
        onChange={(e) => setSlug(e.target.value)}
        disabled={isLocked}
        error={showFormatError}
        placeholder="your-business-name"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Typography
                variant="body2"
                sx={{
                  fontFamily: 'Consolas, Monaco, monospace',
                  fontSize: '0.8rem',
                  color: 'text.secondary',
                  whiteSpace: 'nowrap',
                }}
              >
                {hostPrefix}
              </Typography>
            </InputAdornment>
          ),
          sx: {
            borderRadius: 2,
            fontFamily: 'Consolas, Monaco, monospace',
            fontWeight: 700,
            bgcolor: isDark ? 'rgba(0,0,0,0.35)' : '#ffffff',
          },
        }}
        helperText={
          <Typography variant="caption" color="text.secondary">
            Choose a short, memorable link for your business
          </Typography>
        }
      />

      <Box sx={{ mt: 1 }}>
        <StatusHint status={status} errorMessage={errorMessage} />
      </Box>
    </Box>
  );
}
