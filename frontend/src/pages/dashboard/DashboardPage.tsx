import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Chip, LinearProgress, Divider, List, ListItem, ListItemIcon, ListItemText, Avatar } from '@mui/material';
import { Shield, Warning, CheckCircle, BugReport, Assessment, Policy, People, Business, TrendingUp, Security, Notifications, Error } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const complianceFrameworks = [
  { name: 'GDPR', score: 90, color: '#4caf50' }, { name: 'CCPA', score: 89, color: '#4caf50' },
  { name: 'HIPAA', score: 88, color: '#ff9800' }, { name: 'ISO 27001', score: 91, color: '#4caf50' },
  { name: 'DPDPA', score: 80, color: '#ff9800' }, { name: 'LGPD', score: 86, color: '#ff9800' },
];

const recentAlerts = [
  { id: 1, message: 'Unauthorized access to customer PII', severity: 'critical', time: '2m ago' },
  { id: 2, message: 'GDPR consent violation detected', severity: 'high', time: '15m ago' },
  { id: 3, message: 'Data retention policy breach', severity: 'medium', time: '1h ago' },
  { id: 4, message: 'New vendor risk assessment required', severity: 'low', time: '3h ago' },
  { id: 5, message: 'DSAR deadline approaching (3 days)', severity: 'high', time: '5h ago' },
];

const moduleStatus = [
  { name: 'Asset Discovery', status: 'healthy', count: '2,450 assets' },
  { name: 'Data Classification', status: 'healthy', count: '115K records' },
  { name: 'Risk Assessment', status: 'attention', count: '7 critical risks' },
  { name: 'Compliance', status: 'healthy', count: '88% avg score' },
  { name: 'Monitoring', status: 'attention', count: '12 active alerts' },
  { name: 'DSAR Management', status: 'healthy', count: '3 in progress' },
];

export default function DashboardPage() {
  const sevColors: any = { critical: '#f44336', high: '#ff9800', medium: '#2196f3', low: '#4caf50' };
  return (
    <Box>
      <PageHeader title="Privacy Posture Dashboard" subtitle="POPM v2.1 — 23 modules, 8 compliance frameworks, real-time monitoring" />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Privacy Posture Score" value="87/100" icon={<Shield />} color="#1976d2" trend="+3% this month" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Active Risks" value="23" icon={<Warning />} color="#f44336" trend="7 critical" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Compliance Score" value="88%" icon={<CheckCircle />} color="#4caf50" trend="Across 8 frameworks" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Open DSARs" value="6" icon={<People />} color="#ff9800" trend="1 due this week" /></Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="h6" fontWeight={600} gutterBottom>Compliance by Framework</Typography>
            {complianceFrameworks.map(fw => (
              <Box key={fw.name} sx={{ mb: 1.5 }}>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2" fontWeight={500}>{fw.name}</Typography>
                  <Typography variant="body2" fontWeight={600} color={fw.color}>{fw.score}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={fw.score} sx={{ height: 10, borderRadius: 5, '& .MuiLinearProgress-bar': { bgcolor: fw.color } }} />
              </Box>
            ))}
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}><CardContent>
            <Typography variant="h6" fontWeight={600} gutterBottom>Recent Alerts</Typography>
            <List dense>
              {recentAlerts.map(alert => (
                <ListItem key={alert.id} sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Avatar sx={{ width: 28, height: 28, bgcolor: sevColors[alert.severity], fontSize: '0.7rem' }}>
                      {alert.severity === 'critical' ? <Error sx={{ fontSize: 16 }} /> : <Notifications sx={{ fontSize: 16 }} />}
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText primary={<Typography variant="body2" noWrap>{alert.message}</Typography>} secondary={alert.time} />
                </ListItem>
              ))}
            </List>
          </CardContent></Card>
        </Grid>
      </Grid>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Card><CardContent>
            <Typography variant="h6" fontWeight={600} gutterBottom>Module Health Status</Typography>
            <Grid container spacing={2}>
              {moduleStatus.map(m => (
                <Grid item xs={6} sm={4} md={2} key={m.name}>
                  <Box textAlign="center" p={1.5} borderRadius={2} bgcolor={m.status === 'healthy' ? 'success.50' : 'warning.50'}>
                    <Chip label={m.status === 'healthy' ? '●' : '⚠'} size="small" color={m.status === 'healthy' ? 'success' : 'warning'} />
                    <Typography variant="subtitle2" mt={0.5}>{m.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{m.count}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent></Card>
        </Grid>
      </Grid>
    </Box>
  );
}
