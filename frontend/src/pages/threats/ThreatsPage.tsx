import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Tabs, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Avatar } from '@mui/material';
import { Add, BugReport, Shield, Warning, Security, PlayArrow } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const frameworks = ['STRIDE', 'LINDDUN', 'MITRE Panoptic', 'PAF', 'MITRE ATLAS'];
const threatCategories = [
  { name: 'Spoofing', framework: 'STRIDE', count: 23, critical: 5, color: '#f44336' },
  { name: 'Tampering', framework: 'STRIDE', count: 18, critical: 3, color: '#e91e63' },
  { name: 'Repudiation', framework: 'STRIDE', count: 12, critical: 2, color: '#9c27b0' },
  { name: 'Information Disclosure', framework: 'STRIDE', count: 31, critical: 8, color: '#ff5722' },
  { name: 'Denial of Service', framework: 'STRIDE', count: 15, critical: 4, color: '#ff9800' },
  { name: 'Elevation of Privilege', framework: 'STRIDE', count: 21, critical: 6, color: '#f44336' },
  { name: 'Linkability', framework: 'LINDDUN', count: 14, critical: 3, color: '#2196f3' },
  { name: 'Identifiability', framework: 'LINDDUN', count: 19, critical: 5, color: '#1976d2' },
  { name: 'Non-repudiation', framework: 'LINDDUN', count: 8, critical: 1, color: '#0288d1' },
  { name: 'Detectability', framework: 'LINDDUN', count: 11, critical: 2, color: '#0097a7' },
];

const threats = Array.from({ length: 25 }, (_, i) => ({
  id: `THR-${String(i + 1).padStart(3, '0')}`, name: `Privacy Threat ${i + 1}`,
  category: threatCategories[i % threatCategories.length].name,
  framework: frameworks[i % frameworks.length],
  severity: ['critical', 'high', 'medium', 'low'][i % 4],
  likelihood: Math.floor(Math.random() * 5) + 1, impact: Math.floor(Math.random() * 5) + 1,
  status: ['identified', 'mitigated', 'accepted', 'transferred'][i % 4],
  asset: `Asset-${String((i % 10) + 1).padStart(3, '0')}`,
}));

export default function ThreatsPage() {
  const [tab, setTab] = useState(0);
  const sevColors: any = { critical: 'error', high: 'warning', medium: 'info', low: 'success' };
  return (
    <Box>
      <PageHeader title="Privacy Threat Modelling" subtitle="Module I — 4 frameworks (STRIDE, LINDDUN, MITRE Panoptic, PAF), 200+ threat library"
        action={<Box display="flex" gap={1}><Button variant="outlined" startIcon={<PlayArrow />}>Auto-Generate Threats</Button><Button variant="contained" startIcon={<Add />}>Add Threat</Button></Box>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Threats" value={threats.length} icon={<BugReport />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Critical" value={threats.filter(t => t.severity === 'critical').length} icon={<Warning />} color="#d32f2f" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Frameworks" value={5} icon={<Shield />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Mitigated" value={threats.filter(t => t.status === 'mitigated').length} icon={<Security />} color="#4caf50" /></Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {threatCategories.slice(0, 6).map(tc => (
          <Grid item xs={6} sm={4} md={2} key={tc.name}>
            <Card><CardContent sx={{ textAlign: 'center', py: 1.5 }}>
              <Typography variant="h5" fontWeight={700} color={tc.color}>{tc.count}</Typography>
              <Typography variant="caption" color="text.secondary">{tc.name}</Typography>
              <Chip label={`${tc.critical} critical`} size="small" color="error" sx={{ mt: 0.5, fontSize: '0.65rem' }} />
            </CardContent></Card>
          </Grid>
        ))}
      </Grid>
      <Card><CardContent>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
          <Tab label="All Threats" />{frameworks.map(f => <Tab key={f} label={f} />)}
        </Tabs>
        <TableContainer>
          <Table size="small">
            <TableHead><TableRow><TableCell>ID</TableCell><TableCell>Threat</TableCell><TableCell>Category</TableCell><TableCell>Framework</TableCell><TableCell>Severity</TableCell><TableCell>Risk Score</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody>
              {threats.map(t => (
                <TableRow key={t.id} hover>
                  <TableCell><Typography variant="caption" fontFamily="monospace">{t.id}</Typography></TableCell>
                  <TableCell>{t.name}</TableCell>
                  <TableCell><Chip label={t.category} size="small" variant="outlined" /></TableCell>
                  <TableCell><Chip label={t.framework} size="small" /></TableCell>
                  <TableCell><Chip label={t.severity} size="small" color={sevColors[t.severity]} /></TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <LinearProgress variant="determinate" value={t.likelihood * t.impact * 4} sx={{ flex: 1, height: 6, borderRadius: 3 }} />
                      <Typography variant="caption">{t.likelihood * t.impact}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell><Chip label={t.status} size="small" color={t.status === 'mitigated' ? 'success' : t.status === 'accepted' ? 'info' : 'default'} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
