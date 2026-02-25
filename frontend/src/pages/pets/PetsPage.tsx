import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Tabs, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress, Slider } from '@mui/material';
import { PlayArrow, Shield, Shuffle, Lock, Analytics } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const petOperations = [
  { id: 'PET-001', technique: 'K-Anonymity', dataset: 'Customer Records', kValue: 5, privacyScore: 78, utilityScore: 92, records: 45000, status: 'completed' },
  { id: 'PET-002', technique: 'Differential Privacy', dataset: 'Analytics Data', epsilon: 1.0, privacyScore: 95, utilityScore: 82, records: 120000, status: 'completed' },
  { id: 'PET-003', technique: 'L-Diversity', dataset: 'Health Records', lValue: 3, privacyScore: 85, utilityScore: 88, records: 28000, status: 'completed' },
  { id: 'PET-004', technique: 'Synthetic Data (CTGAN)', dataset: 'Transaction Data', fidelity: 94, privacyScore: 98, utilityScore: 89, records: 200000, status: 'running' },
  { id: 'PET-005', technique: 'Data Masking', dataset: 'Employee PII', maskingRules: 12, privacyScore: 90, utilityScore: 95, records: 8500, status: 'completed' },
];

export default function PetsPage() {
  return (
    <Box>
      <PageHeader title="Privacy Enhancing Technologies" subtitle="Module S — K-anonymity, differential privacy, synthetic data, and encryption"
        action={<Button variant="contained" startIcon={<PlayArrow />}>New PET Operation</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="PET Operations" value={petOperations.length} icon={<Shield />} color="#9c27b0" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Records Protected" value="401K" icon={<Lock />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg Privacy Score" value={`${Math.round(petOperations.reduce((s, p) => s + p.privacyScore, 0) / petOperations.length)}%`} icon={<Shield />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg Utility Score" value={`${Math.round(petOperations.reduce((s, p) => s + p.utilityScore, 0) / petOperations.length)}%`} icon={<Analytics />} color="#ff9800" /></Grid>
      </Grid>
      <Card sx={{ mb: 3 }}><CardContent>
        <Typography variant="h6" gutterBottom>Privacy-Utility Trade-off</Typography>
        <Box display="flex" gap={3} flexWrap="wrap">
          {petOperations.map(p => (
            <Card key={p.id} variant="outlined" sx={{ p: 2, flex: '1 1 200px', minWidth: 200 }}>
              <Typography variant="subtitle2">{p.technique}</Typography>
              <Box mt={1}><Typography variant="caption" color="text.secondary">Privacy</Typography><LinearProgress variant="determinate" value={p.privacyScore} sx={{ height: 8, borderRadius: 4, mb: 1, '& .MuiLinearProgress-bar': { bgcolor: '#4caf50' } }} /></Box>
              <Box><Typography variant="caption" color="text.secondary">Utility</Typography><LinearProgress variant="determinate" value={p.utilityScore} sx={{ height: 8, borderRadius: 4, '& .MuiLinearProgress-bar': { bgcolor: '#2196f3' } }} /></Box>
            </Card>
          ))}
        </Box>
      </CardContent></Card>
      <Card><CardContent>
        <TableContainer>
          <Table>
            <TableHead><TableRow><TableCell>ID</TableCell><TableCell>Technique</TableCell><TableCell>Dataset</TableCell><TableCell align="right">Records</TableCell><TableCell>Privacy</TableCell><TableCell>Utility</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody>
              {petOperations.map(p => (
                <TableRow key={p.id} hover>
                  <TableCell><Typography variant="caption" fontFamily="monospace">{p.id}</Typography></TableCell>
                  <TableCell><Chip label={p.technique} size="small" color="primary" variant="outlined" /></TableCell>
                  <TableCell>{p.dataset}</TableCell>
                  <TableCell align="right">{p.records.toLocaleString()}</TableCell>
                  <TableCell><Chip label={`${p.privacyScore}%`} size="small" color={p.privacyScore >= 90 ? 'success' : 'warning'} /></TableCell>
                  <TableCell><Chip label={`${p.utilityScore}%`} size="small" color={p.utilityScore >= 90 ? 'success' : 'warning'} /></TableCell>
                  <TableCell><Chip label={p.status} size="small" color={p.status === 'completed' ? 'success' : 'warning'} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
