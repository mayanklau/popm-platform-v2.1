import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress } from '@mui/material';
import { Calculate, TrendingUp, ShowChart, Casino } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const simulations = [
  { id: 'SIM-001', name: 'Customer Data Breach Scenario', method: 'Monte Carlo', iterations: 10000, expectedLoss: 2450000, var95: 4200000, var99: 6800000, status: 'completed' },
  { id: 'SIM-002', name: 'Regulatory Fine (GDPR)', method: 'Bayesian Network', iterations: 10000, expectedLoss: 1800000, var95: 3500000, var99: 5200000, status: 'completed' },
  { id: 'SIM-003', name: 'Third-party Vendor Breach', method: 'Monte Carlo', iterations: 10000, expectedLoss: 890000, var95: 1650000, var99: 2400000, status: 'completed' },
  { id: 'SIM-004', name: 'Insider Threat - Data Exfiltration', method: 'Monte Carlo', iterations: 10000, expectedLoss: 3100000, var95: 5800000, var99: 8500000, status: 'running' },
  { id: 'SIM-005', name: 'Cloud Misconfiguration Exposure', method: 'Bayesian Network', iterations: 10000, expectedLoss: 560000, var95: 1100000, var99: 1800000, status: 'completed' },
];

const fmt = (v: number) => `$${(v / 1000000).toFixed(1)}M`;

export default function RiskQuantPage() {
  const totalExpected = simulations.reduce((s, sim) => s + sim.expectedLoss, 0);
  return (
    <Box>
      <PageHeader title="Privacy Risk Quantification" subtitle="Module K — Monte Carlo simulation, Bayesian networks, financial impact analysis"
        action={<Button variant="contained" startIcon={<Calculate />}>New Simulation</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Expected Annual Loss" value={fmt(totalExpected)} icon={<TrendingUp />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Simulations Run" value={simulations.length} icon={<Casino />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg VaR (95%)" value={fmt(simulations.reduce((s, sim) => s + sim.var95, 0) / simulations.length)} icon={<ShowChart />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Max VaR (99%)" value={fmt(Math.max(...simulations.map(s => s.var99)))} icon={<ShowChart />} color="#9c27b0" /></Grid>
      </Grid>
      <Card><CardContent>
        <Typography variant="h6" gutterBottom>Quantification Results</Typography>
        <TableContainer>
          <Table>
            <TableHead><TableRow><TableCell>ID</TableCell><TableCell>Scenario</TableCell><TableCell>Method</TableCell><TableCell align="right">Expected Loss</TableCell><TableCell align="right">VaR 95%</TableCell><TableCell align="right">VaR 99%</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody>
              {simulations.map(sim => (
                <TableRow key={sim.id} hover>
                  <TableCell><Typography variant="caption" fontFamily="monospace">{sim.id}</Typography></TableCell>
                  <TableCell><Typography fontWeight={500}>{sim.name}</Typography></TableCell>
                  <TableCell><Chip label={sim.method} size="small" variant="outlined" /></TableCell>
                  <TableCell align="right"><Typography fontWeight={600} color="error.main">{fmt(sim.expectedLoss)}</Typography></TableCell>
                  <TableCell align="right">{fmt(sim.var95)}</TableCell>
                  <TableCell align="right">{fmt(sim.var99)}</TableCell>
                  <TableCell><Chip label={sim.status} size="small" color={sim.status === 'completed' ? 'success' : 'warning'} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
