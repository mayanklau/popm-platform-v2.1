import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

interface RiskGaugeProps {
  value: number;
  maxValue?: number;
  label: string;
  size?: number;
}

const getColor = (pct: number) => {
  if (pct >= 80) return '#388e3c';
  if (pct >= 60) return '#fbc02d';
  if (pct >= 40) return '#f57c00';
  return '#d32f2f';
};

const RiskGauge: React.FC<RiskGaugeProps> = ({ value, maxValue = 100, label, size = 120 }) => {
  const pct = Math.round((value / maxValue) * 100);
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress
          variant="determinate"
          value={pct}
          size={size}
          thickness={4}
          sx={{ color: getColor(pct), '& .MuiCircularProgress-circle': { strokeLinecap: 'round' } }}
        />
        <Box sx={{
          top: 0, left: 0, bottom: 0, right: 0, position: 'absolute',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Typography variant="h5" fontWeight={700}>{pct}%</Typography>
        </Box>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{label}</Typography>
    </Box>
  );
};

export default RiskGauge;
