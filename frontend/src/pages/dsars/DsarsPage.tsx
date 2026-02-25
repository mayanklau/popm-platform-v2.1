import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Person, AccessTime, CheckCircle, Warning } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const requestTypes = ['access', 'deletion', 'rectification', 'portability', 'objection', 'restriction'];

const columns: GridColDef[] = [
  { field: 'id', headerName: 'Request ID', width: 120 },
  { field: 'subjectName', headerName: 'Data Subject', flex: 1 },
  { field: 'type', headerName: 'Type', width: 130, renderCell: (p) => <Chip label={p.value} size="small" variant="outlined" /> },
  { field: 'jurisdiction', headerName: 'Jurisdiction', width: 110 },
  { field: 'slaDeadline', headerName: 'SLA Deadline', width: 130, renderCell: (p) => {
    const overdue = new Date(p.value) < new Date();
    return <Chip label={p.value} size="small" color={overdue ? 'error' : 'default'} />;
  }},
  { field: 'daysRemaining', headerName: 'Days Left', width: 100, renderCell: (p) => <Chip label={`${p.value}d`} size="small" color={p.value <= 5 ? 'error' : p.value <= 15 ? 'warning' : 'success'} /> },
  { field: 'status', headerName: 'Status', width: 120, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'completed' ? 'success' : p.value === 'in_progress' ? 'warning' : p.value === 'overdue' ? 'error' : 'default'} /> },
];

const dsars = Array.from({ length: 18 }, (_, i) => ({
  id: `DSAR-${String(i + 1).padStart(4, '0')}`, subjectName: `Subject ${i + 1}`,
  type: requestTypes[i % requestTypes.length], jurisdiction: ['EU', 'US-CA', 'UK', 'IN', 'BR'][i % 5],
  slaDeadline: new Date(Date.now() + ((i - 5) * 5) * 86400000).toLocaleDateString(),
  daysRemaining: Math.max(-3, (i - 5) * 5),
  status: i < 4 ? 'completed' : i < 8 ? 'in_progress' : i === 5 ? 'overdue' : 'pending',
}));

export default function DsarsPage() {
  return (
    <Box>
      <PageHeader title="Data Subject Rights & DSARs" subtitle="Module U — DSAR intake, fulfillment automation, deletion management"
        action={<Button variant="contained" startIcon={<Add />}>New DSAR</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total DSARs" value={dsars.length} icon={<Person />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="In Progress" value={dsars.filter(d => d.status === 'in_progress').length} icon={<AccessTime />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Completed" value={dsars.filter(d => d.status === 'completed').length} icon={<CheckCircle />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Overdue" value={dsars.filter(d => d.status === 'overdue').length} icon={<Warning />} color="#f44336" /></Grid>
      </Grid>
      <Card><CardContent>
        <DataGrid rows={dsars} columns={columns} pageSizeOptions={[10, 25]} autoHeight disableRowSelectionOnClick />
      </CardContent></Card>
    </Box>
  );
}
