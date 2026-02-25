import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Policy, Gavel, CheckCircle, Schedule } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const fwkList = ['GDPR', 'CCPA', 'HIPAA', 'ISO 27001', 'SOC 2', 'LGPD', 'DPDPA'];

const columns: GridColDef[] = [
  { field: 'name', headerName: 'Policy', flex: 1.5, renderCell: (p) => <Typography fontWeight={500}>{p.value}</Typography> },
  { field: 'frameworks', headerName: 'Frameworks', flex: 1.2, renderCell: (p) => <Box display="flex" gap={0.5} flexWrap="wrap">{(p.value as string[]).map(f => <Chip key={f} label={f} size="small" variant="outlined" />)}</Box> },
  { field: 'version', headerName: 'Version', width: 90 },
  { field: 'approvalStatus', headerName: 'Approval', width: 120, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'approved' ? 'success' : p.value === 'pending' ? 'warning' : 'default'} /> },
  { field: 'effectiveDate', headerName: 'Effective', width: 120 },
  { field: 'reviewDate', headerName: 'Next Review', width: 120 },
];

const policies = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1, name: ['Data Protection Policy', 'Privacy Notice', 'Cookie Policy', 'Data Retention Policy', 'DSAR Procedure', 'Breach Notification', 'Consent Management', 'Employee Privacy'][i % 8],
  frameworks: fwkList.slice(0, (i % 4) + 2), version: `${Math.floor(i / 3) + 1}.${i % 3}`,
  approvalStatus: ['approved', 'pending', 'draft'][i % 3],
  effectiveDate: '2025-01-15', reviewDate: '2026-07-15',
}));

export default function PoliciesPage() {
  return (
    <Box>
      <PageHeader title="Policy & Governance" subtitle="Module C — Policy management with framework mapping (6+ frameworks)"
        action={<Button variant="contained" startIcon={<Add />}>New Policy</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Policies" value={policies.length} icon={<Policy />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Approved" value={policies.filter(p => p.approvalStatus === 'approved').length} icon={<CheckCircle />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Pending Review" value={policies.filter(p => p.approvalStatus === 'pending').length} icon={<Schedule />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Frameworks" value={fwkList.length} icon={<Gavel />} color="#9c27b0" /></Grid>
      </Grid>
      <Card><CardContent>
        <DataGrid rows={policies} columns={columns} pageSizeOptions={[10]} autoHeight disableRowSelectionOnClick rowHeight={60} />
      </CardContent></Card>
    </Box>
  );
}
