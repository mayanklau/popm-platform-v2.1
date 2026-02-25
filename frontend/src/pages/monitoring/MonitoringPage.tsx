import React, { useState, useEffect } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton } from '@mui/material';
import { Notifications, Warning, CheckCircle, Error, Refresh, Visibility } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const severities = ['critical', 'high', 'medium', 'low'];
const alertTypes = ['privacy_violation', 'compliance_breach', 'data_leak', 'unauthorized_access', 'consent_violation', 'retention_breach'];

const alerts = Array.from({ length: 30 }, (_, i) => ({
  id: `ALT-${String(i + 1).padStart(4, '0')}`, type: alertTypes[i % alertTypes.length],
  severity: severities[i % severities.length], source: `Asset-${(i % 10) + 1}`,
  message: `Privacy alert detected: ${alertTypes[i % alertTypes.length].replace(/_/g, ' ')}`,
  timestamp: new Date(Date.now() - i * 3600000).toISOString(),
  status: i < 5 ? 'new' : i < 15 ? 'acknowledged' : 'resolved',
}));

const sevColors: any = { critical: 'error', high: 'warning', medium: 'info', low: 'success' };

export default function MonitoringPage() {
  return (
    <Box>
      <PageHeader title="Real-time Monitoring" subtitle="Module D — 10K+ alerts/day, multi-framework compliance dashboards"
        action={<Button variant="outlined" startIcon={<Refresh />}>Refresh</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Active Alerts" value={alerts.filter(a => a.status !== 'resolved').length} icon={<Notifications />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Critical" value={alerts.filter(a => a.severity === 'critical').length} icon={<Error />} color="#d32f2f" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Acknowledged" value={alerts.filter(a => a.status === 'acknowledged').length} icon={<Visibility />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Resolved Today" value={alerts.filter(a => a.status === 'resolved').length} icon={<CheckCircle />} color="#4caf50" /></Grid>
      </Grid>
      <Card><CardContent>
        <TableContainer>
          <Table size="small">
            <TableHead><TableRow><TableCell>ID</TableCell><TableCell>Type</TableCell><TableCell>Severity</TableCell><TableCell>Source</TableCell><TableCell>Message</TableCell><TableCell>Time</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody>
              {alerts.slice(0, 20).map(a => (
                <TableRow key={a.id} hover sx={{ bgcolor: a.severity === 'critical' && a.status === 'new' ? 'error.50' : 'inherit' }}>
                  <TableCell><Typography variant="caption" fontFamily="monospace">{a.id}</Typography></TableCell>
                  <TableCell><Chip label={a.type.replace(/_/g, ' ')} size="small" variant="outlined" /></TableCell>
                  <TableCell><Chip label={a.severity} size="small" color={sevColors[a.severity]} /></TableCell>
                  <TableCell>{a.source}</TableCell>
                  <TableCell><Typography variant="body2" noWrap sx={{ maxWidth: 250 }}>{a.message}</Typography></TableCell>
                  <TableCell><Typography variant="caption">{new Date(a.timestamp).toLocaleTimeString()}</Typography></TableCell>
                  <TableCell><Chip label={a.status} size="small" color={a.status === 'resolved' ? 'success' : a.status === 'new' ? 'error' : 'warning'} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
