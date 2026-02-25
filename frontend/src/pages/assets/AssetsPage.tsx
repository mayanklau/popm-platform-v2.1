import React, { useState, useEffect } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, TextField, MenuItem, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, LinearProgress, Tabs, Tab } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Search, CloudSync, FilterList, Download, Refresh, Storage, Cloud, Dns, Security } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import { useApi } from '@/hooks/useApi';

const assetTypes = ['database', 'server', 'cloud_storage', 'application', 'api', 'data_warehouse', 'saas', 'endpoint'];
const environments = ['production', 'staging', 'development', 'dr'];
const classificationLevels = ['public', 'internal', 'confidential', 'restricted'];

const columns: GridColDef[] = [
  { field: 'name', headerName: 'Asset Name', flex: 1.5, renderCell: (p) => (
    <Box><Typography variant="body2" fontWeight={600}>{p.value}</Typography><Typography variant="caption" color="text.secondary">{p.row.ipAddress || p.row.hostname}</Typography></Box>
  )},
  { field: 'type', headerName: 'Type', width: 130, renderCell: (p) => <Chip label={p.value} size="small" variant="outlined" /> },
  { field: 'environment', headerName: 'Environment', width: 120, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'production' ? 'error' : 'default'} /> },
  { field: 'classification', headerName: 'Classification', width: 130, renderCell: (p) => {
    const colors: any = { restricted: 'error', confidential: 'warning', internal: 'info', public: 'success' };
    return <Chip label={p.value} size="small" color={colors[p.value] || 'default'} />;
  }},
  { field: 'riskScore', headerName: 'Risk', width: 100, renderCell: (p) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <LinearProgress variant="determinate" value={p.value} sx={{ flex: 1, height: 8, borderRadius: 4, '& .MuiLinearProgress-bar': { backgroundColor: p.value > 75 ? '#f44336' : p.value > 50 ? '#ff9800' : p.value > 25 ? '#2196f3' : '#4caf50' }}} />
      <Typography variant="caption">{p.value}</Typography>
    </Box>
  )},
  { field: 'owner', headerName: 'Owner', width: 140 },
  { field: 'lastScanned', headerName: 'Last Scanned', width: 140, valueFormatter: (v: any) => v ? new Date(v).toLocaleDateString() : 'Never' },
  { field: 'status', headerName: 'Status', width: 110, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'active' ? 'success' : 'default'} /> },
];

const mockAssets = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1, name: `Asset-${String(i + 1).padStart(3, '0')}`, type: assetTypes[i % assetTypes.length],
  environment: environments[i % environments.length], classification: classificationLevels[i % classificationLevels.length],
  riskScore: Math.floor(Math.random() * 100), owner: `team-${['engineering', 'data', 'security', 'ops'][i % 4]}`,
  lastScanned: new Date(Date.now() - Math.random() * 30 * 86400000).toISOString(), status: i % 7 === 0 ? 'inactive' : 'active',
  ipAddress: `10.${Math.floor(i / 256)}.${i % 256}.${(i * 3) % 256}`, hostname: `srv-${['db', 'app', 'api', 'web'][i % 4]}-${i + 1}.corp.local`,
}));

export default function AssetsPage() {
  const [assets] = useState(mockAssets);
  const [scanDialogOpen, setScanDialogOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const stats = {
    total: assets.length, critical: assets.filter(a => a.riskScore > 75).length,
    unscanned: assets.filter(a => !a.lastScanned).length, production: assets.filter(a => a.environment === 'production').length,
  };

  return (
    <Box>
      <PageHeader title="Asset & Data Discovery" subtitle="Module A — Cloud and on-premise asset scanning with 10K+ capacity"
        action={<Box display="flex" gap={1}><Button variant="outlined" startIcon={<CloudSync />} onClick={() => setScanDialogOpen(true)}>Scan Assets</Button><Button variant="contained" startIcon={<Add />}>Add Asset</Button></Box>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Assets" value={stats.total} icon={<Storage />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Critical Risk" value={stats.critical} icon={<Security />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Production" value={stats.production} icon={<Cloud />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Unscanned" value={stats.unscanned} icon={<Dns />} color="#9c27b0" /></Grid>
      </Grid>
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Tabs value={tab} onChange={(_, v) => setTab(v)}><Tab label="All Assets" /><Tab label="Databases" /><Tab label="Cloud" /><Tab label="Applications" /></Tabs>
            <Box display="flex" gap={1}><TextField size="small" placeholder="Search assets..." InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> }} /><IconButton><FilterList /></IconButton><IconButton><Download /></IconButton><IconButton><Refresh /></IconButton></Box>
          </Box>
          <DataGrid rows={assets} columns={columns} pageSizeOptions={[10, 25, 50]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} autoHeight disableRowSelectionOnClick sx={{ border: 'none', '& .MuiDataGrid-row:hover': { backgroundColor: 'action.hover' } }} />
        </CardContent>
      </Card>
      <Dialog open={scanDialogOpen} onClose={() => setScanDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Scan Assets</DialogTitle>
        <DialogContent>
          <TextField select fullWidth label="Scan Type" defaultValue="full" sx={{ mt: 1, mb: 2 }}><MenuItem value="full">Full Discovery Scan</MenuItem><MenuItem value="incremental">Incremental Scan</MenuItem><MenuItem value="targeted">Targeted Scan</MenuItem></TextField>
          <TextField select fullWidth label="Environment" defaultValue="all"><MenuItem value="all">All Environments</MenuItem>{environments.map(e => <MenuItem key={e} value={e}>{e}</MenuItem>)}</TextField>
        </DialogContent>
        <DialogActions><Button onClick={() => setScanDialogOpen(false)}>Cancel</Button><Button variant="contained" onClick={() => setScanDialogOpen(false)}>Start Scan</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
