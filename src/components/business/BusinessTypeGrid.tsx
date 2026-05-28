import { Card, CardActionArea, CardContent, Grid, Typography, Box, alpha } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { BUSINESS_TYPES } from '@/config/businessTypes';
import { useSiteStore } from '@/state/useSiteStore';

export function BusinessTypeGrid() {
  const navigate = useNavigate();
  const setBusinessType = useSiteStore((s) => s.setBusinessType);

  return (
    <Grid container spacing={3}>
      {BUSINESS_TYPES.map((type) => {
        const Icon = type.icon;
        return (
          <Grid item xs={12} sm={6} md={4} key={type.id}>
            <Card 
              elevation={0}
              sx={{ 
                height: '100%',
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                overflow: 'visible',
                position: 'relative',
                '&:hover': {
                  borderColor: 'primary.main',
                  boxShadow: (theme) => `0 12px 24px -4px ${alpha(theme.palette.primary.main, 0.15)}`,
                  transform: 'translateY(-4px)'
                }
              }}
            >
              <CardActionArea
                onClick={() => {
                  setBusinessType(type.id);
                  navigate(`/build/${type.id}`);
                }}
                sx={{ height: '100%', p: 3, borderRadius: 4 }}
              >
                <CardContent sx={{ p: 0 }}>
                  <Box 
                    sx={{ 
                      display: 'inline-flex',
                      p: 2, 
                      borderRadius: 3, 
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                      color: 'primary.main',
                      mb: 2 
                    }}
                  >
                    <Icon sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {type.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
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
