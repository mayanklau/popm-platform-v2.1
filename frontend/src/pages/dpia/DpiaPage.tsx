import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Stepper, Step, StepLabel } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, AutoFixHigh, Assessment, Description } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const dpiaSteps = ['Identify Need', 'Describe Processing', 'Assess Necessity', 'Identify Risks', 'Mitigation Measures', 'Consultation', 'Approval'];

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 100 },
  { field: 'name', headerName: 'DPIA Name', flex: 1.5 },
  { field: 'processingActivity', headerName: 'Processing Activity', flex: 1 },
  { field: 'riskLevel', headerName: 'Risk Level', width: 120, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'high' ? 'error' : p.value === 'medium' ? 'warning' : 'success'} /> },
  { field: 'step', headerName: 'Current Step', width: 160 },
  { field: 'dueDate', headerName: 'Due Date', width: 120 },
  { field: 'status', headerName: 'Status', width: 120, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'completed' ? 'success' : p.value === 'in_progress' ? 'warning' : 'default'} /> },
];

const dpias = Array.from({ length: 12 }, (_, i) => ({
  id: `DPIA-${String(i + 1).padStart(3, '0')}`, name: `Data Protection Impact Assessment ${i + 1}`,
  processingActivity: ['Customer Profiling', 'Biometric Auth', 'Location Tracking', 'Health Data Processing'][i % 4],
  riskLevel: ['high', 'medium', 'low'][i % 3], step: dpiaSteps[i % dpiaSteps.length],
  dueDate: new Date(Date.now() + (i * 7) * 86400000).toLocaleDateString(),
  status: ['completed', 'in_progress', 'not_started'][i % 3],
}));

export default function DpiaPage() {
  return (
    <Box>
      <PageHeader title="Data Protection Impact Assessment" subtitle="Module Q — GDPR DPIA automation with auto-generation from ROPA"
        action={<Box display="flex" gap={1}><Button variant="outlined" startIcon={<AutoFixHigh />}>Auto-Generate</Button><Button variant="contained" startIcon={<Add />}>New DPIA</Button></Box>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total DPIAs" value={dpias.length} icon={<Assessment />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="In Progress" value={dpias.filter(d => d.status === 'in_progress').length} icon={<Description />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="High Risk" value={dpias.filter(d => d.riskLevel === 'high').length} icon={<Assessment />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Completed" value={dpias.filter(d => d.status === 'completed').length} icon={<Assessment />} color="#4caf50" /></Grid>
      </Grid>
      <Card sx={{ mb: 3 }}><CardContent>
        <Typography variant="subtitle2" gutterBottom>DPIA Workflow Steps</Typography>
        <Stepper alternativeLabel>{dpiaSteps.map(s => <Step key={s}><StepLabel>{s}</StepLabel></Step>)}</Stepper>
      </CardContent></Card>
      <Card><CardContent>
        <DataGrid rows={dpias} columns={columns} pageSizeOptions={[10]} autoHeight disableRowSelectionOnClick />
      </CardContent></Card>
    </Box>
  );
}
