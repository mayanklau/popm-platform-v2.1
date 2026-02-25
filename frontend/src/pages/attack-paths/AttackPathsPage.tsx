import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Avatar, LinearProgress } from '@mui/material';
import { Route, PlayArrow, Security, Warning, BugReport } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const attackPaths = [
  { id: 'AP-001', name: 'External → Web App → Customer DB', steps: 4, riskScore: 92, status: 'critical', source: 'Internet', target: 'Customer Database', techniques: ['SQL Injection', 'Privilege Escalation'] },
  { id: 'AP-002', name: 'Insider → HR System → PII Export', steps: 3, riskScore: 78, status: 'high', source: 'Employee Endpoint', target: 'HR Database', techniques: ['Credential Abuse', 'Data Exfiltration'] },
  { id: 'AP-003', name: 'Vendor API → Data Lake → Analytics', steps: 5, riskScore: 65, status: 'medium', source: 'Third-party API', target: 'Analytics Platform', techniques: ['API Abuse', 'Lateral Movement'] },
  { id: 'AP-004', name: 'Cloud Misconfig → S3 → Public Exposure', steps: 2, riskScore: 88, status: 'critical', source: 'Cloud Config', target: 'S3 Bucket', techniques: ['Misconfiguration', 'Data Exposure'] },
  { id: 'AP-005', name: 'Phishing → Admin → All Systems', steps: 6, riskScore: 95, status: 'critical', source: 'Email', target: 'Domain Admin', techniques: ['Phishing', 'Credential Theft', 'Lateral Movement'] },
];

export default function AttackPathsPage() {
  const sevColors: any = { critical: 'error', high: 'warning', medium: 'info', low: 'success' };
  return (
    <Box>
      <PageHeader title="Attack Path Analysis" subtitle="Module P — Automated attack path discovery, visualization, and risk aggregation"
        action={<Button variant="contained" startIcon={<PlayArrow />}>Discover Paths</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Attack Paths" value={attackPaths.length} icon={<Route />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Critical Paths" value={attackPaths.filter(a => a.status === 'critical').length} icon={<Warning />} color="#d32f2f" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg Risk Score" value={Math.round(attackPaths.reduce((s, a) => s + a.riskScore, 0) / attackPaths.length)} icon={<Security />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Unique Techniques" value={[...new Set(attackPaths.flatMap(a => a.techniques))].length} icon={<BugReport />} color="#9c27b0" /></Grid>
      </Grid>
      <Card><CardContent>
        <TableContainer>
          <Table>
            <TableHead><TableRow><TableCell>ID</TableCell><TableCell>Path</TableCell><TableCell>Steps</TableCell><TableCell>Risk Score</TableCell><TableCell>Techniques</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody>
              {attackPaths.map(ap => (
                <TableRow key={ap.id} hover>
                  <TableCell><Typography variant="caption" fontFamily="monospace">{ap.id}</Typography></TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={500}>{ap.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{ap.source} → {ap.target}</Typography>
                  </TableCell>
                  <TableCell><Chip label={`${ap.steps} steps`} size="small" /></TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <LinearProgress variant="determinate" value={ap.riskScore} sx={{ flex: 1, height: 8, borderRadius: 4 }} /><Typography variant="caption" fontWeight={600}>{ap.riskScore}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell><Box display="flex" gap={0.5} flexWrap="wrap">{ap.techniques.map(t => <Chip key={t} label={t} size="small" variant="outlined" />)}</Box></TableCell>
                  <TableCell><Chip label={ap.status} size="small" color={sevColors[ap.status]} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
