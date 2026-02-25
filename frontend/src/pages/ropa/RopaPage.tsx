import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Tabs, Tab } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, AutoFixHigh, Download, Description } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const columns: GridColDef[] = [
  { field: 'name', headerName: 'Processing Activity', flex: 1.5 },
  { field: 'purpose', headerName: 'Purpose', flex: 1.2 },
  { field: 'legalBasis', headerName: 'Legal Basis', width: 160, renderCell: (p) => <Chip label={p.value} size="small" variant="outlined" /> },
  { field: 'dataSubjects', headerName: 'Data Subjects', width: 140 },
  { field: 'retention', headerName: 'Retention', width: 120 },
  { field: 'crossBorder', headerName: 'Cross-border', width: 120, renderCell: (p) => <Chip label={p.value ? 'Yes' : 'No'} size="small" color={p.value ? 'warning' : 'default'} /> },
  { field: 'status', headerName: 'Status', width: 110, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'active' ? 'success' : 'default'} /> },
];

const mockRecords = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1, name: ['Customer Onboarding', 'Employee Payroll', 'Marketing Analytics', 'Support Tickets', 'Payment Processing', 'Health Records', 'Recruitment', 'Website Analytics'][i % 8],
  purpose: ['Service delivery', 'Legal obligation', 'Direct marketing', 'Customer support', 'Contract fulfillment', 'Healthcare', 'Hiring', 'Analytics'][i % 8],
  legalBasis: ['Consent', 'Legitimate Interest', 'Contract', 'Legal Obligation', 'Vital Interest'][i % 5],
  dataSubjects: ['Customers', 'Employees', 'Prospects', 'Patients', 'Applicants'][i % 5],
  retention: `${[12, 24, 36, 60, 84][i % 5]} months`, crossBorder: i % 3 === 0, status: i % 5 === 0 ? 'review' : 'active',
}));

export default function RopaPage() {
  return (
    <Box>
      <PageHeader title="Record of Processing Activities" subtitle="Module N — GDPR Article 30 ROPA management with automated generation"
        action={<Box display="flex" gap={1}><Button variant="outlined" startIcon={<AutoFixHigh />}>Auto-Generate from DFDs</Button><Button variant="contained" startIcon={<Add />}>New Record</Button></Box>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Records" value={mockRecords.length} icon={<Description />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Active" value={mockRecords.filter(r => r.status === 'active').length} icon={<Description />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Cross-border" value={mockRecords.filter(r => r.crossBorder).length} icon={<Description />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Under Review" value={mockRecords.filter(r => r.status === 'review').length} icon={<Description />} color="#9c27b0" /></Grid>
      </Grid>
      <Card><CardContent>
        <DataGrid rows={mockRecords} columns={columns} pageSizeOptions={[10, 25]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} autoHeight disableRowSelectionOnClick />
      </CardContent></Card>
    </Box>
  );
}
