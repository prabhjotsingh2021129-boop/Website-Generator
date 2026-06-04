import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import { useSiteConfig } from '../context/SiteConfigContext';

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const DEFAULT_MESSAGES: Record<string, string[]> = {
  chemist: ['— 100% Genuine Medicines', '— Trusted by Thousands', '— Fast Home Delivery', '— Best Health Support'],
  dentist: ['— Painless Treatments', '— Expert Dental Care', '— Advanced Technology', '— Beautiful Smiles'],
  doctor: ['— Compassionate Care', '— Top Rated Specialists', '— State-of-the-Art Facility', '— Patient First Approach'],
  laboratory: ['— 100% Accurate Results', '— NABL Accredited Lab', '— Free Home Collection', '— Quick Turnaround'],
  beauty_salon: ['— Premium Beauty Services', '— Highly Trained Stylists', '— Top Quality Products', '— Ultimate Relaxation'],
  salon: ['— Award Winning Stylists', '— Luxury Hair Care', '— Trendy Transformations', '— Flawless Grooming'],
  departmental_store: ['— Fresh Daily Produce', '— Unbeatable Prices', '— Huge Variety', '— Friendly Service'],
  shoes_store: ['— Premium Footwear', '— Exclusive Collections', '— Unmatched Comfort', '— Trendy Designs'],
};

export function BottomMarquee() {
  const config = useSiteConfig();
  const messages = DEFAULT_MESSAGES[config.businessType] || ['— Premium Quality', '— 100% Satisfaction', '— Expert Service', '— Trusted Brand'];
  
  // We repeat the messages to ensure it is wider than any screen
  const repeatedMessages = [...messages, ...messages, ...messages];

  return (
      <Box 
        sx={{ 
          bgcolor: '#0B1729', 
          color: '#fff', 
          py: 4, 
          overflow: 'hidden', 
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex'
        }}
      >
        <Box 
          sx={{ 
            display: 'flex', 
            width: 'max-content',
            animation: `${scroll} 80s linear infinite`,
            willChange: 'transform',
          }}
        >
        <Box sx={{ display: 'flex', flexShrink: 0, px: 2 }}>
          {repeatedMessages.map((msg, idx) => (
            <Box key={`a-${idx}`} sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography 
                variant="h2"
                sx={{ 
                  fontSize: { xs: '2rem', md: '3.5rem' }, 
                  fontFamily: 'serif', 
                  fontStyle: 'italic',
                  fontWeight: 400, 
                  px: 4,
                  opacity: 0.9,
                  color: '#fff',
                  whiteSpace: 'nowrap'
                }}
              >
                {msg}
              </Typography>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#FF5C39', opacity: 0.8 }} />
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'flex', flexShrink: 0, px: 2 }}>
          {repeatedMessages.map((msg, idx) => (
            <Box key={`b-${idx}`} sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography 
                variant="h2"
                sx={{ 
                  fontSize: { xs: '2rem', md: '3.5rem' }, 
                  fontFamily: 'serif', 
                  fontStyle: 'italic',
                  fontWeight: 400, 
                  px: 4,
                  opacity: 0.9,
                  color: '#fff',
                  whiteSpace: 'nowrap'
                }}
              >
                {msg}
              </Typography>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#FF5C39', opacity: 0.8 }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
