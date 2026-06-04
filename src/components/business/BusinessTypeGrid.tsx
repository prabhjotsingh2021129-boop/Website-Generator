import { Card, CardActionArea, CardContent, Grid, Typography, Box, useTheme, Fade } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { BUSINESS_TYPES } from '@/config/businessTypes';
import { useSiteStore } from '@/state/useSiteStore';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export function BusinessTypeGrid() {
  const navigate = useNavigate();
  const setBusinessType = useSiteStore((s) => s.setBusinessType);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Grid container spacing={4}>
      {BUSINESS_TYPES.map((type, index) => {
        const Icon = type.icon;
        // Alternate between primary and secondary gradients for variety
        const gradient = index % 2 === 0 
          ? 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)' 
          : 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)';
        const shadowColor = index % 2 === 0 ? 'rgba(79, 70, 229, 0.4)' : 'rgba(236, 72, 153, 0.4)';

        return (
          <Grid item xs={12} sm={6} md={4} key={type.id}>
            <Card 
              elevation={0}
              sx={{ 
                height: '100%',
                borderRadius: 6,
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
                bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
                backdropFilter: isDark ? 'blur(20px)' : 'none',
                boxShadow: isDark 
                  ? '0 4px 20px -2px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)' 
                  : '0 10px 30px -5px rgba(0,0,0,0.05)',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '4px',
                  background: gradient,
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                },
                '&:hover': {
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  boxShadow: isDark 
                    ? `0 20px 40px -10px ${shadowColor}, inset 0 1px 0 rgba(255,255,255,0.1)` 
                    : `0 20px 40px -10px ${shadowColor}`,
                  transform: 'translateY(-8px)',
                  '&::before': { opacity: 1 },
                  '& .icon-container': {
                    transform: 'scale(1.1) rotate(5deg)',
                    boxShadow: `0 12px 24px -6px ${shadowColor}`,
                  },
                  '& .arrow-icon': {
                    opacity: 1,
                    transform: 'translateX(0)',
                  }
                }
              }}
            >
              <CardActionArea
                onClick={() => {
                  setBusinessType(type.id);
                  navigate(`/build/${type.id}`);
                }}
                sx={{ height: '100%', p: 4, borderRadius: 6, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start' }}
              >
                <CardContent sx={{ p: 0, width: '100%', display: 'flex', flexDirection: 'column', height: '100%' }}>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%', mb: 4 }}>
                    <Box 
                      className="icon-container"
                      sx={{ 
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 64,
                        height: 64,
                        borderRadius: 4, 
                        background: gradient,
                        color: '#ffffff',
                        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        boxShadow: `0 8px 16px -4px ${shadowColor}`,
                      }}
                    >
                      <Icon sx={{ fontSize: 32 }} />
                    </Box>
                    <Box 
                      className="arrow-icon"
                      sx={{ 
                        width: 40, 
                        height: 40, 
                        borderRadius: '50%', 
                        bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: isDark ? '#fff' : '#000',
                        opacity: 0,
                        transform: 'translateX(-10px)',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <ArrowForwardIcon fontSize="small" />
                    </Box>
                  </Box>

                  <Typography variant="h5" fontWeight={800} gutterBottom sx={{ letterSpacing: '-0.02em', color: 'text.primary' }}>
                    {type.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, fontSize: '1rem', mb: 2, flexGrow: 1 }}>
                    {type.description}
                  </Typography>

                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}
