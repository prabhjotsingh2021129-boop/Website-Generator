import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import { useSiteConfig } from '../context/SiteConfigContext';

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const DEFAULT_MESSAGES: Record<string, string[]> = {
  chemist: ['FREE HOME DELIVERY', '100% GENUINE MEDICINES', 'EXPERT PHARMACISTS', '24/7 SUPPORT', '10% OFF ON PRESCRIPTION'],
  dentist: ['EXPERT DENTISTS', 'PAINLESS TREATMENTS', 'ADVANCED EQUIPMENT', 'FREE CONSULTATION', 'SMILE DESIGNING'],
  doctor: ['TOP SPECIALISTS', 'NO LONG WAITING', 'ADVANCED CARE', 'EMERGENCY SUPPORT', 'ONLINE BOOKING'],
  laboratory: ['ACCURATE RESULTS', 'FREE HOME COLLECTION', 'NABL ACCREDITED', 'SAME DAY REPORTS', 'LATEST TECHNOLOGY'],
  beauty_salon: ['PREMIUM SERVICES', 'EXPERT STYLISTS', 'BRIDAL PACKAGES', 'HYGIENIC ENVIRONMENT', '20% OFF FIRST VISIT'],
  salon: ['TOP HAIRSTYLISTS', 'LUXURY PRODUCTS', 'RELAXING AMBIANCE', 'BEARD GROOMING', 'TRENDY CUTS'],
  departmental_store: ['FREE DELIVERY', 'FRESH PRODUCE', 'BEST PRICES', 'DAILY DISCOUNTS', 'WIDE RANGE OF PRODUCTS'],
  shoes_store: ['NEW ARRIVALS', 'PREMIUM QUALITY', 'EASY RETURNS', 'FREE SHIPPING', 'EXCLUSIVE BRANDS'],
};

export function TopMarquee() {
  const config = useSiteConfig();
  const messages = DEFAULT_MESSAGES[config.businessType] || ['PREMIUM QUALITY', 'EXPERT STAFF', '100% SATISFACTION', 'BOOK NOW'];
  
  // We repeat the messages to ensure it is wider than any screen
  const repeatedMessages = [...messages, ...messages, ...messages];

  return (
    <>
      <style>
        {`
          @keyframes top-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
      <Box 
        sx={{ 
          bgcolor: '#0B1729', 
          color: '#fff', 
          py: 1, 
          overflow: 'hidden', 
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex'
        }}
      >
        <Box 
          sx={{ 
            display: 'flex', 
            width: 'max-content',
            animation: 'top-scroll 20s linear infinite',
          }}
        >
        <Box sx={{ display: 'flex', flexShrink: 0, px: 2 }}>
          {repeatedMessages.map((msg, idx) => (
            <Box key={`a-${idx}`} sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: 2, px: 3, whiteSpace: 'nowrap' }}>
                {msg}
              </Typography>
              <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#FF5C39' }} />
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'flex', flexShrink: 0, px: 2 }}>
          {repeatedMessages.map((msg, idx) => (
            <Box key={`b-${idx}`} sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: 2, px: 3, whiteSpace: 'nowrap' }}>
                {msg}
              </Typography>
              <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#FF5C39' }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
    </>
  );
}
