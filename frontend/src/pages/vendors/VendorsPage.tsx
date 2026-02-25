import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, LinearProgress } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Business, Security, Warning, CheckCircle } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const columns: GridColDef[] = [
  { field: 'name', headerName: 'Vendor', flex: 1.2, renderCell: (p) => <Typography fontWeight={500}>{p.value}</Typography> },
  { field: 'category', headerName: 'Category', width: 140, renderCell: (p) => <Chip label={p.value} size="small" variant="outlined" /> },
  { field: 'riskScore', headerName: 'Risk Score', width: 140, renderCell: (p) => (
    <Box display="flex" alignItems="center" gap={1}><LinearProgress variant="determinate" value={p.value} sx={{ flex: 1, height: 8, borderRadius: 4 }} /><Typography variant="caption">{p.value}</Typography></Box>
  )},
  { field: 'dpaStatus', headerName: 'DPA', width: 110, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'signed' ? 'success' : 'warning'} /> },
  { field: 'certifications', headerName: 'Certifications', flex: 1, renderCell: (p) => <Box display="flex" gap={0.5}>{(p.value as string[]).map(c => <Chip key={c} label={c} size="small" variant="outlined" />)}</Box> },
  { field: 'lastAssessed', headerName: 'Last Assessed', width: 120 },
  { field: 'status', headerName: 'Status', width: 110, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'approved' ? 'success' : p.value === 'review' ? 'warning' : 'error'} /> },
];

const vendors = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1, name: ['AWS', 'Salesforce', 'Stripe', 'Twilio', 'SendGrid', 'Snowflake', 'DataDog', 'Okta', 'Zendesk', 'HubSpot'][i % 10],
  category: ['Cloud Provider', 'CRM', 'Payment', 'Communication', 'Analytics', 'Identity'][i % 6],
  riskScore: 20 + Math.floor(Math.random() * 60), dpaStatus: i % 3 === 0 ? 'pending' : 'signed',
  certifications: [['SOC 2', 'ISO 27001'], ['HIPAA', 'SOC 2'], ['PCI DSS', 'SOC 2'], ['ISO 27001']][i % 4],
  lastAssessed: '2026-01-15', status: ['approved', 'review', 'rejected'][i % 3],
}));

export default function VendorsPage() {
  return (
    <Box>
      <PageHeader title="Vendor & Third-Party Risk" subtitle="Module T — Vendor inventory, continuous monitoring, and risk scoring"
        action={<Button variant="contained" startIcon={<Add />}>Add Vendor</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Vendors" value={vendors.length} icon={<Business />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="High Risk" value={vendors.filter(v => v.riskScore > 60).length} icon={<Warning />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="DPA Signed" value={vendors.filter(v => v.dpaStatus === 'signed').length} icon={<CheckCircle />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Approved" value={vendors.filter(v => v.status === 'approved').length} icon={<Security />} color="#9c27b0" /></Grid>
      </Grid>
      <Card><CardContent>
        <DataGrid rows={vendors} columns={columns} pageSizeOptions={[10, 25]} autoHeight disableRowSelectionOnClick rowHeight={56} />
      </CardContent></Card>
    </Box>
  );
}
