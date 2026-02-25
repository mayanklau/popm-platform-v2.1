import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress } from '@mui/material';
import { Public, Flag, Gavel, CheckCircle } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const jurisdictions = [
  { code: 'EU', name: 'European Union', framework: 'GDPR', requirements: 52, compliant: 47, score: 90 },
  { code: 'UK', name: 'United Kingdom', framework: 'UK GDPR', requirements: 48, compliant: 43, score: 89 },
  { code: 'US-CA', name: 'California, US', framework: 'CCPA/CPRA', requirements: 38, compliant: 34, score: 89 },
  { code: 'IN', name: 'India', framework: 'DPDPA 2023', requirements: 35, compliant: 28, score: 80 },
  { code: 'BR', name: 'Brazil', framework: 'LGPD', requirements: 30, compliant: 26, score: 86 },
  { code: 'AU', name: 'Australia', framework: 'Privacy Act', requirements: 28, compliant: 25, score: 89 },
  { code: 'JP', name: 'Japan', framework: 'APPI', requirements: 32, compliant: 28, score: 87 },
  { code: 'KR', name: 'South Korea', framework: 'PIPA', requirements: 30, compliant: 26, score: 86 },
  { code: 'SG', name: 'Singapore', framework: 'PDPA', requirements: 25, compliant: 22, score: 88 },
  { code: 'ZA', name: 'South Africa', framework: 'POPIA', requirements: 27, compliant: 23, score: 85 },
  { code: 'CA', name: 'Canada', framework: 'PIPEDA', requirements: 26, compliant: 24, score: 92 },
];

export default function RegionalCompliancePage() {
  return (
    <Box>
      <PageHeader title="Regional & DPDPA Compliance" subtitle="Module O — 11 jurisdictions, DPDPA (India), jurisdiction-specific requirements"
        action={<Button variant="contained" startIcon={<Public />}>Add Jurisdiction</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Jurisdictions" value={jurisdictions.length} icon={<Public />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Requirements" value={jurisdictions.reduce((s, j) => s + j.requirements, 0)} icon={<Gavel />} color="#9c27b0" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Compliant" value={jurisdictions.reduce((s, j) => s + j.compliant, 0)} icon={<CheckCircle />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg Score" value={`${Math.round(jurisdictions.reduce((s, j) => s + j.score, 0) / jurisdictions.length)}%`} icon={<Flag />} color="#ff9800" /></Grid>
      </Grid>
      <Card><CardContent>
        <TableContainer>
          <Table>
            <TableHead><TableRow><TableCell>Code</TableCell><TableCell>Jurisdiction</TableCell><TableCell>Framework</TableCell><TableCell align="right">Requirements</TableCell><TableCell>Compliance Score</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody>
              {jurisdictions.map(j => (
                <TableRow key={j.code} hover>
                  <TableCell><Chip label={j.code} size="small" /></TableCell>
                  <TableCell><Typography fontWeight={500}>{j.name}</Typography></TableCell>
                  <TableCell><Chip label={j.framework} size="small" variant="outlined" /></TableCell>
                  <TableCell align="right">{j.compliant}/{j.requirements}</TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <LinearProgress variant="determinate" value={j.score} sx={{ flex: 1, height: 8, borderRadius: 4, '& .MuiLinearProgress-bar': { bgcolor: j.score >= 90 ? '#4caf50' : j.score >= 80 ? '#ff9800' : '#f44336' } }} />
                      <Typography variant="caption" fontWeight={600}>{j.score}%</Typography>
                    </Box>
                  </TableCell>
                  <TableCell><Chip label={j.score >= 85 ? 'Compliant' : 'Action Needed'} size="small" color={j.score >= 85 ? 'success' : 'warning'} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
