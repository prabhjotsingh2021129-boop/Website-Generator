import { Card, CardActionArea, CardContent, Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { BUSINESS_TYPES } from '@/config/businessTypes';
import { useSiteStore } from '@/state/useSiteStore';

export function BusinessTypeGrid() {
  const navigate = useNavigate();
  const setBusinessType = useSiteStore((s) => s.setBusinessType);

  return (
    <Grid container spacing={2}>
      {BUSINESS_TYPES.map((type) => {
        const Icon = type.icon;
        return (
          <Grid item xs={12} sm={6} md={4} key={type.id}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea
                onClick={() => {
                  setBusinessType(type.id);
                  navigate(`/build/${type.id}`);
                }}
                sx={{ height: '100%', p: 2 }}
              >
                <CardContent>
                  <Icon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="h6" gutterBottom>
                    {type.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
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
