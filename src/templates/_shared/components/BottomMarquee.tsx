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
          background: 'linear-gradient(90deg, #081122 0%, #0b1729 50%, #081122 100%)',
          color: '#fff', 
          py: { xs: 2.5, md: 3 },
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
            animation: `${scroll} 65s linear infinite`,
            willChange: 'transform',
          }}
        >
        <Box sx={{ display: 'flex', flexShrink: 0, px: 2 }}>
          {repeatedMessages.map((msg, idx) => (
            <Box key={`a-${idx}`} sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography 
                variant="h3"
                sx={{ 
                  fontSize: { xs: '1.2rem', md: '2rem' },
                  fontFamily: '"Fraunces", serif',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  px: { xs: 2.5, md: 3.5 },
                  opacity: 0.88,
                  color: '#fff',
                  whiteSpace: 'nowrap'
                }}
              >
                {msg}
              </Typography>
              <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: '#FF5C39', opacity: 0.8 }} />
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'flex', flexShrink: 0, px: 2 }}>
          {repeatedMessages.map((msg, idx) => (
            <Box key={`b-${idx}`} sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography 
                variant="h3"
                sx={{ 
                  fontSize: { xs: '1.2rem', md: '2rem' },
                  fontFamily: '"Fraunces", serif',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  px: { xs: 2.5, md: 3.5 },
                  opacity: 0.88,
                  color: '#fff',
                  whiteSpace: 'nowrap'
                }}
              >
                {msg}
              </Typography>
              <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: '#FF5C39', opacity: 0.8 }} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
