import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Avatar } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, People, AdminPanelSettings, Security, VerifiedUser } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const roles = ['admin', 'privacy_officer', 'dpo', 'analyst', 'auditor', 'viewer', 'compliance_manager', 'security_admin'];
const columns: GridColDef[] = [
  { field: 'name', headerName: 'User', flex: 1.2, renderCell: (p) => (
    <Box display="flex" alignItems="center" gap={1}>
      <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.8rem' }}>{(p.value as string).split(' ').map((n: string) => n[0]).join('')}</Avatar>
      <Box><Typography variant="body2" fontWeight={500}>{p.value}</Typography><Typography variant="caption" color="text.secondary">{p.row.email}</Typography></Box>
    </Box>
  )},
  { field: 'role', headerName: 'Role', width: 160, renderCell: (p) => <Chip label={p.value.replace(/_/g, ' ')} size="small" color={p.value === 'admin' ? 'error' : p.value === 'dpo' ? 'primary' : 'default'} /> },
  { field: 'mfaEnabled', headerName: 'MFA', width: 80, renderCell: (p) => <Chip label={p.value ? 'On' : 'Off'} size="small" color={p.value ? 'success' : 'default'} /> },
  { field: 'lastLogin', headerName: 'Last Login', width: 160 },
  { field: 'status', headerName: 'Status', width: 110, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'active' ? 'success' : 'default'} /> },
];

const users = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1, name: `User ${i + 1}`, email: `user${i + 1}@company.com`,
  role: roles[i % roles.length], mfaEnabled: i % 3 !== 0,
  lastLogin: new Date(Date.now() - i * 86400000).toLocaleString(), status: i % 6 === 0 ? 'inactive' : 'active',
}));

export default function UsersPage() {
  return (
    <Box>
      <PageHeader title="User Management" subtitle="Module H — Authentication, RBAC, MFA, audit logging"
        action={<Button variant="contained" startIcon={<Add />}>Add User</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Users" value={users.length} icon={<People />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Admins" value={users.filter(u => u.role === 'admin').length} icon={<AdminPanelSettings />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="MFA Enabled" value={users.filter(u => u.mfaEnabled).length} icon={<Security />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Active" value={users.filter(u => u.status === 'active').length} icon={<VerifiedUser />} color="#9c27b0" /></Grid>
      </Grid>
      <Card><CardContent>
        <DataGrid rows={users} columns={columns} pageSizeOptions={[10]} autoHeight disableRowSelectionOnClick rowHeight={56} />
      </CardContent></Card>
    </Box>
  );
}
