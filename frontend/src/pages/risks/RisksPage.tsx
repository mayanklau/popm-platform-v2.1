import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Tabs, Tab } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Assessment, TrendingUp, Warning, CheckCircle } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const riskMatrix = Array.from({ length: 5 }, (_, likelihood) =>
  Array.from({ length: 5 }, (_, impact) => {
    const score = (likelihood + 1) * (impact + 1);
    return { likelihood: likelihood + 1, impact: impact + 1, score, count: Math.floor(Math.random() * 8) };
  })
).flat();

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'name', headerName: 'Risk', flex: 1.5 },
  { field: 'category', headerName: 'Category', width: 150, renderCell: (p) => <Chip label={p.value} size="small" variant="outlined" /> },
  { field: 'likelihood', headerName: 'Likelihood', width: 100, type: 'number' },
  { field: 'impact', headerName: 'Impact', width: 100, type: 'number' },
  { field: 'riskLevel', headerName: 'Level', width: 120, renderCell: (p) => {
    const colors: any = { critical: 'error', high: 'warning', medium: 'info', low: 'success' };
    return <Chip label={p.value} size="small" color={colors[p.value]} />;
  }},
  { field: 'owner', headerName: 'Owner', width: 140 },
  { field: 'status', headerName: 'Status', width: 130, renderCell: (p) => <Chip label={p.value} size="small" color={p.value === 'mitigated' ? 'success' : p.value === 'open' ? 'error' : 'default'} /> },
];

const risks = Array.from({ length: 30 }, (_, i) => {
  const l = Math.floor(Math.random() * 5) + 1, imp = Math.floor(Math.random() * 5) + 1, s = l * imp;
  return { id: `RSK-${String(i + 1).padStart(3, '0')}`, name: `Privacy Risk ${i + 1}`,
    category: ['Data Breach', 'Non-compliance', 'Consent Violation', 'Cross-border', 'Third-party', 'Insider'][i % 6],
    likelihood: l, impact: imp, score: s,
    riskLevel: s >= 20 ? 'critical' : s >= 12 ? 'high' : s >= 6 ? 'medium' : 'low',
    owner: `Team ${['Privacy', 'Security', 'Legal', 'Engineering'][i % 4]}`,
    status: ['open', 'in_progress', 'mitigated', 'accepted'][i % 4],
  };
});

export default function RisksPage() {
  return (
    <Box>
      <PageHeader title="Privacy Risk Assessment" subtitle="Module B — Risk scoring with PIA templates, gap analysis, and risk matrix"
        action={<Button variant="contained" startIcon={<Add />}>New Assessment</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Risks" value={risks.length} icon={<Assessment />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Critical" value={risks.filter(r => r.riskLevel === 'critical').length} icon={<Warning />} color="#d32f2f" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg Score" value={(risks.reduce((s, r) => s + r.score, 0) / risks.length).toFixed(1)} icon={<TrendingUp />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Mitigated" value={risks.filter(r => r.status === 'mitigated').length} icon={<CheckCircle />} color="#4caf50" /></Grid>
      </Grid>
      <Card sx={{ mb: 3 }}><CardContent>
        <Typography variant="h6" gutterBottom>Risk Matrix (Likelihood × Impact)</Typography>
        <Box display="grid" gridTemplateColumns="repeat(6, 1fr)" gap={0.5} sx={{ maxWidth: 500 }}>
          <Box />{[1, 2, 3, 4, 5].map(i => <Box key={i} textAlign="center"><Typography variant="caption" fontWeight={600}>Impact {i}</Typography></Box>)}
          {[5, 4, 3, 2, 1].map(l => (<React.Fragment key={l}>
            <Box textAlign="center" display="flex" alignItems="center"><Typography variant="caption" fontWeight={600}>L{l}</Typography></Box>
            {[1, 2, 3, 4, 5].map(i => { const s = l * i; const bg = s >= 20 ? '#f44336' : s >= 12 ? '#ff9800' : s >= 6 ? '#ffeb3b' : '#4caf50'; const cnt = riskMatrix.find(r => r.likelihood === l && r.impact === i)?.count || 0;
              return <Box key={i} sx={{ bgcolor: bg, borderRadius: 1, p: 0.5, textAlign: 'center', minHeight: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Typography variant="caption" fontWeight={600} color={s >= 12 ? '#fff' : '#000'}>{cnt}</Typography></Box>;
            })}
          </React.Fragment>))}
        </Box>
      </CardContent></Card>
      <Card><CardContent>
        <DataGrid rows={risks} columns={columns} pageSizeOptions={[10, 25]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} autoHeight disableRowSelectionOnClick />
      </CardContent></Card>
    </Box>
  );
}
