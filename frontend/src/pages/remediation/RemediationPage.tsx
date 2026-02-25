import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, LinearProgress } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Build, Schedule, CheckCircle, Warning } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'Task ID', width: 110 },
  { field: 'title', headerName: 'Task', flex: 1.5 },
  { field: 'priority', headerName: 'Priority', width: 110, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'critical' ? 'error' : p.value === 'high' ? 'warning' : 'default'} /> },
  { field: 'assignee', headerName: 'Assignee', width: 140 },
  { field: 'slaDeadline', headerName: 'SLA', width: 120 },
  { field: 'progress', headerName: 'Progress', width: 150, renderCell: (p) => <Box display="flex" alignItems="center" gap={1}><LinearProgress variant="determinate" value={p.value} sx={{ flex: 1, height: 8, borderRadius: 4 }} /><Typography variant="caption">{p.value}%</Typography></Box> },
  { field: 'status', headerName: 'Status', width: 120, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'completed' ? 'success' : p.value === 'overdue' ? 'error' : p.value === 'in_progress' ? 'warning' : 'default'} /> },
];

const tasks = Array.from({ length: 20 }, (_, i) => ({
  id: `REM-${String(i + 1).padStart(3, '0')}`, title: `Remediation Task ${i + 1}`,
  priority: ['critical', 'high', 'medium', 'low'][i % 4], assignee: `Team ${['Privacy', 'Security', 'Engineering', 'Legal'][i % 4]}`,
  slaDeadline: new Date(Date.now() + (i * 3) * 86400000).toLocaleDateString(), progress: Math.min(100, i * 12),
  status: i < 4 ? 'completed' : i < 10 ? 'in_progress' : i === 11 ? 'overdue' : 'pending',
}));

export default function RemediationPage() {
  return (
    <Box>
      <PageHeader title="Remediation & Action Management" subtitle="Module E — Task workflow, SLA tracking, AI-powered recommendations"
        action={<Button variant="contained" startIcon={<Add />}>New Task</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Tasks" value={tasks.length} icon={<Build />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="In Progress" value={tasks.filter(t => t.status === 'in_progress').length} icon={<Schedule />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Completed" value={tasks.filter(t => t.status === 'completed').length} icon={<CheckCircle />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Overdue" value={tasks.filter(t => t.status === 'overdue').length} icon={<Warning />} color="#f44336" /></Grid>
      </Grid>
      <Card><CardContent>
        <DataGrid rows={tasks} columns={columns} pageSizeOptions={[10, 25]} autoHeight disableRowSelectionOnClick />
      </CardContent></Card>
    </Box>
  );
}
