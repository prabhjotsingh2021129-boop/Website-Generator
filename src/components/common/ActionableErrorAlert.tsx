import { Alert, AlertTitle, Box, Button, Stack } from '@mui/material';
import type { FriendlyError } from '@/utils/errorMessages';

export function ActionableErrorAlert({
  error,
  onRetry,
  onDismiss,
  secondaryAction,
}: {
  error: FriendlyError;
  onRetry?: () => void;
  onDismiss?: () => void;
  secondaryAction?: { label: string; onClick: () => void };
}) {
  return (
    <Alert
      severity="error"
      onClose={onDismiss}
      sx={{ alignItems: 'flex-start' }}
    >
      <AlertTitle sx={{ mb: 0.5 }}>{error.title}</AlertTitle>
      {error.message}
      {(onRetry && error.canRetry) || secondaryAction ? (
        <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
          {onRetry && error.canRetry && (
            <Button size="small" variant="outlined" color="inherit" onClick={onRetry}>
              {error.retryLabel ?? 'Retry'}
            </Button>
          )}
          {secondaryAction && (
            <Button size="small" color="inherit" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </Stack>
      ) : null}
    </Alert>
  );
}

export function InlineErrorBox({
  error,
  onRetry,
}: {
  error: FriendlyError;
  onRetry?: () => void;
}) {
  return (
    <Box sx={{ mb: 2 }}>
      <ActionableErrorAlert error={error} onRetry={onRetry} />
    </Box>
  );
}
