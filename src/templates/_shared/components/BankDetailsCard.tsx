import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Grid,
  IconButton,
  Snackbar,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import { useSiteConfig } from '@templates/_shared/context/SiteConfigContext';

export function BankDetailsCard({ isDark = false }: { isDark?: boolean }) {
  const config = useSiteConfig();
  const secondaryColor = config.secondaryColor || '#10b981';
  const meta = (config.templateMeta ?? {}) as Record<string, string | undefined>;

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const paymentSectionBadge = meta.paymentSectionBadge || 'PAYMENT';
  const paymentSectionTitle = meta.paymentSectionTitle || 'Bank & Payment Details';
  const bankNameLabel = meta.bankNameLabel || 'BANK NAME';
  const bankName = meta.bankName || 'Bank Of Baroda';
  const accountHolderLabel = meta.accountHolderLabel || 'ACCOUNT HOLDER';
  const accountTypeLabel = meta.accountTypeLabel || 'ACCOUNT TYPE';
  const accountType = meta.accountType || 'Current Account';
  const accountNumberLabel = meta.accountNumberLabel || 'ACCOUNT NUMBER';
  const accountNumber = meta.accountNumber || '78450200002946';
  const ifscCodeLabel = meta.ifscCodeLabel || 'IFSC CODE';
  const ifscCode = meta.ifscCode || 'BARB0VJMLUD';

  const upiId = `${config.phone?.replace(/\D/g, '') || '9888244551'}@okbizaxis`;

  const copyToClipboard = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setToastMessage(`${label} copied to clipboard!`);
    }
  };

  const upiPayHref = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    config.businessName || 'Business'
  )}&cu=INR`;

  return (
    <Card
      id="gx-sec-payment"
      sx={{
        p: { xs: 3, md: 4.5 },
        borderRadius: '24px',
        bgcolor: isDark ? 'rgba(15, 23, 42, 0.65)' : '#ffffff',
        backdropFilter: isDark ? 'blur(16px)' : 'none',
        border: '1px solid',
        borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)',
        boxShadow: isDark
          ? '0 20px 40px -15px rgba(0,0,0,0.5)'
          : '0 8px 30px rgba(0, 0, 0, 0.05)',
        color: isDark ? '#ffffff' : '#0f172a',
      }}
    >
      {/* Header Tag & Section Title */}
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.8,
          bgcolor: isDark ? 'rgba(16,185,129,0.18)' : `${secondaryColor}1a`,
          color: secondaryColor,
          px: 1.5,
          py: 0.4,
          borderRadius: '999px',
          fontSize: '0.72rem',
          fontWeight: 800,
          letterSpacing: '0.04em',
          mb: 1.5,
        }}
      >
        <AccountBalanceIcon sx={{ fontSize: 15 }} />
        {paymentSectionBadge}
      </Box>

      <Typography sx={{ fontWeight: 900, fontSize: { xs: '1.4rem', sm: '1.75rem' }, mb: 3, letterSpacing: '-0.02em' }}>
        {paymentSectionTitle}
      </Typography>

      {/* Bank Info Grid */}
      <Grid container spacing={2} sx={{ mb: 3.5 }}>
        <Grid item xs={12} sm={4}>
          <Box
            sx={{
              p: 2,
              borderRadius: '16px',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9',
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
            }}
          >
            <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: isDark ? '#94a3b8' : '#64748b', textTransform: 'uppercase' }}>
              {bankNameLabel}
            </Typography>
            <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', mt: 0.4 }}>
              {bankName}
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box
            sx={{
              p: 2,
              borderRadius: '16px',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9',
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
            }}
          >
            <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: isDark ? '#94a3b8' : '#64748b', textTransform: 'uppercase' }}>
              {accountHolderLabel}
            </Typography>
            <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', mt: 0.4 }} noWrap>
              {config.businessName}
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box
            sx={{
              p: 2,
              borderRadius: '16px',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9',
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
            }}
          >
            <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: isDark ? '#94a3b8' : '#64748b', textTransform: 'uppercase' }}>
              {accountTypeLabel}
            </Typography>
            <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', mt: 0.4 }}>
              {accountType}
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Box
            sx={{
              p: 2,
              borderRadius: '16px',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9',
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: isDark ? '#94a3b8' : '#64748b', textTransform: 'uppercase' }}>
                {accountNumberLabel}
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', fontFamily: 'monospace', mt: 0.4 }}>
                {accountNumber}
              </Typography>
            </Box>

            <Tooltip title="Copy Account Number">
              <IconButton
                size="small"
                onClick={() => copyToClipboard(accountNumber, 'Account number')}
                sx={{
                  color: secondaryColor,
                  bgcolor: isDark ? 'rgba(255,255,255,0.08)' : '#ffffff',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                  '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.15)' : '#ffffff' },
                }}
              >
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Box
            sx={{
              p: 2,
              borderRadius: '16px',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9',
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: isDark ? '#94a3b8' : '#64748b', textTransform: 'uppercase' }}>
                {ifscCodeLabel}
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', fontFamily: 'monospace', mt: 0.4 }}>
                {ifscCode}
              </Typography>
            </Box>

            <Tooltip title="Copy IFSC Code">
              <IconButton
                size="small"
                onClick={() => copyToClipboard(ifscCode, 'IFSC code')}
                sx={{
                  color: secondaryColor,
                  bgcolor: isDark ? 'rgba(255,255,255,0.08)' : '#ffffff',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                  '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.15)' : '#ffffff' },
                }}
              >
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Grid>
      </Grid>

      {/* UPI QR Code Container */}
      <Box
        sx={{
          p: { xs: 2.5, sm: 3.5 },
          borderRadius: '20px',
          bgcolor: isDark ? 'rgba(16,185,129,0.08)' : '#eaf7f2',
          border: '1px solid',
          borderColor: isDark ? 'rgba(16,185,129,0.25)' : 'rgba(16,185,129,0.2)',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'center',
          gap: 3,
        }}
      >
        <Box
          component="img"
          src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
            upiPayHref
          )}`}
          alt="Scan to Pay UPI QR Code"
          sx={{
            width: 120,
            height: 120,
            borderRadius: '16px',
            bgcolor: '#ffffff',
            p: 1.2,
            boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
            border: '1px solid rgba(0,0,0,0.05)',
          }}
        />

        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', sm: 'flex-start' }, textAlign: { xs: 'center', sm: 'left' } }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
            <QrCode2Icon sx={{ color: secondaryColor, fontSize: 20 }} />
            <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: secondaryColor, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Scan to Pay with UPI
            </Typography>
          </Stack>

          <Typography sx={{ fontWeight: 900, fontSize: '1.15rem', fontFamily: 'monospace', mb: 1.5 }}>
            {upiId}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} width={{ xs: '100%', sm: 'auto' }}>
            <Button
              variant="outlined"
              onClick={() => copyToClipboard(upiId, 'UPI ID')}
              startIcon={<ContentCopyIcon />}
              sx={{
                bgcolor: '#ffffff',
                borderColor: secondaryColor,
                color: secondaryColor,
                borderRadius: '999px',
                px: 2.5,
                py: 0.7,
                fontWeight: 700,
                fontSize: '0.8rem',
                textTransform: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                '&:hover': { bgcolor: `${secondaryColor}1a` },
              }}
            >
              Copy UPI ID
            </Button>

            <Button
              variant="contained"
              component="a"
              href={upiPayHref}
              startIcon={<PhoneAndroidIcon />}
              sx={{
                bgcolor: secondaryColor,
                color: '#ffffff',
                borderRadius: '999px',
                px: 2.5,
                py: 0.7,
                fontWeight: 800,
                fontSize: '0.8rem',
                textTransform: 'none',
                boxShadow: `0 4px 14px ${secondaryColor}50`,
                '&:hover': { filter: 'brightness(0.95)' },
              }}
            >
              Pay via Any UPI App
            </Button>
          </Stack>
        </Box>
      </Box>

      <Snackbar
        open={Boolean(toastMessage)}
        autoHideDuration={3000}
        onClose={() => setToastMessage(null)}
        message={
          <Stack direction="row" spacing={1} alignItems="center">
            <CheckCircleIcon sx={{ color: '#10b981', fontSize: 20 }} />
            <Typography variant="body2" fontWeight={600}>
              {toastMessage}
            </Typography>
          </Stack>
        }
      />
    </Card>
  );
}
