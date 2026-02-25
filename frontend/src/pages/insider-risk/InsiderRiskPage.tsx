import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, LinearProgress } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { PersonSearch, Warning, Security, TrendingUp, Shield } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'Alert ID', width: 110 },
  { field: 'user', headerName: 'User', width: 150 },
  { field: 'detectionType', headerName: 'Detection Type', width: 180, renderCell: (p) => <Chip label={p.value.replace(/_/g, ' ')} size="small" variant="outlined" /> },
  { field: 'riskScore', headerName: 'Risk Score', width: 140, renderCell: (p) => (
    <Box display="flex" alignItems="center" gap={1}>
      <LinearProgress variant="determinate" value={p.value} sx={{ flex: 1, height: 8, borderRadius: 4, '& .MuiLinearProgress-bar': { bgcolor: p.value > 80 ? '#f44336' : p.value > 60 ? '#ff9800' : '#4caf50' } }} />
      <Typography variant="caption">{p.value}</Typography>
    </Box>
  )},
  { field: 'anomalyScore', headerName: 'Anomaly', width: 100 },
  { field: 'timestamp', headerName: 'Detected', width: 140, valueFormatter: (v: any) => new Date(v).toLocaleString() },
  { field: 'status', headerName: 'Status', width: 120, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'resolved' ? 'success' : p.value === 'investigating' ? 'warning' : 'error'} /> },
];

const detectionTypes = ['anomalous_access', 'data_exfiltration', 'policy_violation', 'privilege_escalation'];
const insiderAlerts = Array.from({ length: 15 }, (_, i) => ({
  id: `IR-${String(i + 1).padStart(4, '0')}`, user: `user${i + 1}@company.com`,
  detectionType: detectionTypes[i % detectionTypes.length], riskScore: 30 + Math.floor(Math.random() * 65),
  anomalyScore: (0.3 + Math.random() * 0.65).toFixed(2),
  timestamp: new Date(Date.now() - i * 7200000).toISOString(),
  status: i < 3 ? 'new' : i < 8 ? 'investigating' : 'resolved',
}));

export default function InsiderRiskPage() {
  return (
    <Box>
      <PageHeader title="Insider Risk & Threat Detection" subtitle="Module V — User behavior analytics, exfiltration detection, anomaly detection"
        action={<Button variant="contained" startIcon={<PersonSearch />}>Investigate</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Active Alerts" value={insiderAlerts.filter(a => a.status !== 'resolved').length} icon={<Warning />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="High Risk Users" value={insiderAlerts.filter(a => a.riskScore > 70).length} icon={<PersonSearch />} color="#d32f2f" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Investigating" value={insiderAlerts.filter(a => a.status === 'investigating').length} icon={<Security />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Resolved" value={insiderAlerts.filter(a => a.status === 'resolved').length} icon={<Shield />} color="#4caf50" /></Grid>
      </Grid>
      <Card><CardContent>
        <DataGrid rows={insiderAlerts} columns={columns} pageSizeOptions={[10]} autoHeight disableRowSelectionOnClick />
      </CardContent></Card>
    </Box>
  );
}
