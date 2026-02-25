import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, LinearProgress } from '@mui/material';
import { PlayArrow, Verified, Warning, Gavel, TrendingUp } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const frameworks = [
  { name: 'GDPR', rules: 52, passing: 47, score: 90, articles: ['Art.5', 'Art.6', 'Art.7', 'Art.12-22', 'Art.25', 'Art.30', 'Art.32', 'Art.33', 'Art.35'] },
  { name: 'CCPA', rules: 38, passing: 34, score: 89, articles: ['§1798.100', '§1798.105', '§1798.110', '§1798.120', '§1798.130'] },
  { name: 'HIPAA', rules: 45, passing: 40, score: 88, articles: ['Privacy Rule', 'Security Rule', 'Breach Notification'] },
  { name: 'ISO 27001', rules: 60, passing: 55, score: 91, articles: ['A.5-A.18 Controls'] },
  { name: 'SOC 2', rules: 42, passing: 39, score: 92, articles: ['CC1-CC9', 'P1-P8'] },
  { name: 'DPDPA', rules: 35, passing: 28, score: 80, articles: ['§4-§17', 'Data Fiduciary', 'Children Data'] },
  { name: 'LGPD', rules: 30, passing: 26, score: 86, articles: ['Art.7-Art.16', 'Art.37-Art.45'] },
];

export default function CompliancePage() {
  const totalRules = frameworks.reduce((s, f) => s + f.rules, 0);
  const totalPassing = frameworks.reduce((s, f) => s + f.passing, 0);
  return (
    <Box>
      <PageHeader title="Privacy Compliance Automation" subtitle="Module L — 50+ rules per framework, automated evidence collection"
        action={<Button variant="contained" startIcon={<PlayArrow />}>Run Compliance Check</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Frameworks" value={frameworks.length} icon={<Gavel />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Rules" value={totalRules} icon={<Verified />} color="#9c27b0" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Passing" value={totalPassing} icon={<TrendingUp />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Failing" value={totalRules - totalPassing} icon={<Warning />} color="#f44336" /></Grid>
      </Grid>
      <Grid container spacing={2}>
        {frameworks.map(fw => (
          <Grid item xs={12} sm={6} md={4} key={fw.name}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="h6" fontWeight={600}>{fw.name}</Typography>
                  <Chip label={`${fw.score}%`} size="small" color={fw.score >= 90 ? 'success' : fw.score >= 80 ? 'warning' : 'error'} />
                </Box>
                <LinearProgress variant="determinate" value={fw.score} sx={{ height: 10, borderRadius: 5, mb: 1.5, '& .MuiLinearProgress-bar': { bgcolor: fw.score >= 90 ? '#4caf50' : fw.score >= 80 ? '#ff9800' : '#f44336' } }} />
                <Typography variant="body2" color="text.secondary">{fw.passing}/{fw.rules} rules passing</Typography>
                <Box mt={1} display="flex" gap={0.5} flexWrap="wrap">
                  {fw.articles.slice(0, 4).map(a => <Chip key={a} label={a} size="small" variant="outlined" sx={{ fontSize: '0.65rem' }} />)}
                  {fw.articles.length > 4 && <Chip label={`+${fw.articles.length - 4}`} size="small" />}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
