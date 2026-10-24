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

type DetailRow = {
  key: string;
  label: string;
  value: string;
  span: 4 | 6;
  mono?: boolean;
  noWrap?: boolean;
  copyAs?: string;
};

/** Trims a configured value and treats a blank one as absent. */
function configured(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * Bank and UPI payment details for a published site.
 *
 * Every value here is money routing information, so nothing is ever defaulted: an
 * earlier version fell back to a hard-coded account number, IFSC and UPI handle, which
 * meant any site whose owner had not filled these in advertised somebody else's
 * account — with a working "pay" button pointing at it. A detail that is not
 * configured is simply not shown, and when none are configured the section is omitted
 * entirely rather than rendered empty.
 */
export function BankDetailsCard({ isDark = false }: { isDark?: boolean }) {
  const config = useSiteConfig();
  const secondaryColor = config.secondaryColor || '#10b981';
  const meta = (config.templateMeta ?? {}) as Record<string, string | undefined>;

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Labels are presentation, so they keep sensible defaults.
  const paymentSectionBadge = meta.paymentSectionBadge || 'PAYMENT';
  const paymentSectionTitle = meta.paymentSectionTitle || 'Bank & Payment Details';

  // Values are the owner's own banking details, so they have no defaults at all.
  const bankName = configured(meta.bankName);
  const accountType = configured(meta.accountType);
  const accountNumber = configured(meta.accountNumber);
  const ifscCode = configured(meta.ifscCode);
  const upiId = configured(meta.upiId);

  const bankRows: DetailRow[] = [];
  if (bankName) {
    bankRows.push({
      key: 'bankName',
      label: meta.bankNameLabel || 'BANK NAME',
      value: bankName,
      span: 4,
    });
  }
  if (config.businessName) {
    bankRows.push({
      key: 'accountHolder',
      label: meta.accountHolderLabel || 'ACCOUNT HOLDER',
      value: config.businessName,
      span: 4,
      noWrap: true,
    });
  }
  if (accountType) {
    bankRows.push({
      key: 'accountType',
      label: meta.accountTypeLabel || 'ACCOUNT TYPE',
      value: accountType,
      span: 4,
    });
  }
  if (accountNumber) {
    bankRows.push({
      key: 'accountNumber',
      label: meta.accountNumberLabel || 'ACCOUNT NUMBER',
      value: accountNumber,
      span: 6,
      mono: true,
      copyAs: 'Account number',
    });
  }
  if (ifscCode) {
    bankRows.push({
      key: 'ifscCode',
      label: meta.ifscCodeLabel || 'IFSC CODE',
      value: ifscCode,
      span: 6,
      mono: true,
      copyAs: 'IFSC code',
    });
  }

  // The account holder alone says nothing about where to pay.
  const hasBankDetails = bankRows.some((row) => row.key !== 'accountHolder');
  if (!hasBankDetails && !upiId) return null;

  const copyToClipboard = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setToastMessage(`${label} copied to clipboard!`);
    }
  };

  const upiPayHref = upiId
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
        config.businessName || 'Business'
      )}&cu=INR`
    : undefined;

  const detailBoxSx = {
    p: 2,
    borderRadius: '16px',
    border: '1px solid',
    borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9',
    bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
  } as const;

  const detailLabelSx = {
    fontSize: '0.68rem',
    fontWeight: 700,
    color: isDark ? '#94a3b8' : '#64748b',
    textTransform: 'uppercase',
  } as const;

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

      {/* Bank Info Grid — only the details the owner actually configured */}
      {hasBankDetails && (
        <Grid container spacing={2} sx={{ mb: 3.5 }}>
          {bankRows.map((row) => (
            <Grid item xs={12} sm={row.span} key={row.key}>
              <Box
                sx={
                  row.copyAs
                    ? {
                        ...detailBoxSx,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }
                    : detailBoxSx
                }
              >
                <Box>
                  <Typography sx={detailLabelSx}>{row.label}</Typography>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      mt: 0.4,
                      ...(row.mono ? { fontFamily: 'monospace' } : {}),
                    }}
                    noWrap={row.noWrap}
                  >
                    {row.value}
                  </Typography>
                </Box>

                {row.copyAs && (
                  <Tooltip title={`Copy ${row.label.toLowerCase()}`}>
                    <IconButton
                      size="small"
                      aria-label={`Copy ${row.copyAs}`}
                      onClick={() => copyToClipboard(row.value, row.copyAs as string)}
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
                )}
              </Box>
            </Grid>
          ))}
        </Grid>
      )}

      {/* UPI QR Code Container — only when a UPI ID is configured */}
      {upiId && upiPayHref && (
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
      )}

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
