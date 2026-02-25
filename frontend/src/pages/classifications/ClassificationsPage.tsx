import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, LinearProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tabs, Tab, Avatar } from '@mui/material';
import { PlayArrow, Category, Fingerprint, Email, CreditCard, Phone } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const piiPatterns = [
  { pattern: 'Email Address', icon: <Email />, count: 12453, confidence: 98, sources: 23 },
  { pattern: 'SSN', icon: <Fingerprint />, count: 3421, confidence: 95, sources: 8 },
  { pattern: 'Credit Card', icon: <CreditCard />, count: 8932, confidence: 97, sources: 15 },
  { pattern: 'Phone Number', icon: <Phone />, count: 18234, confidence: 92, sources: 31 },
  { pattern: 'IP Address', icon: <Fingerprint />, count: 45231, confidence: 89, sources: 42 },
  { pattern: 'Passport Number', icon: <Fingerprint />, count: 1234, confidence: 91, sources: 5 },
  { pattern: 'IBAN', icon: <CreditCard />, count: 2341, confidence: 94, sources: 7 },
  { pattern: 'Date of Birth', icon: <Fingerprint />, count: 15632, confidence: 88, sources: 19 },
  { pattern: 'Medical Record #', icon: <Fingerprint />, count: 4521, confidence: 93, sources: 6 },
  { pattern: 'Driver License', icon: <Fingerprint />, count: 2890, confidence: 90, sources: 4 },
];

const classificationLevels = [
  { level: 'Restricted', color: '#f44336', count: 12, pct: 8 },
  { level: 'Confidential', color: '#ff9800', count: 34, pct: 23 },
  { level: 'Internal', color: '#2196f3', count: 67, pct: 45 },
  { level: 'Public', color: '#4caf50', count: 36, pct: 24 },
];

export default function ClassificationsPage() {
  const [tab, setTab] = useState(0);
  return (
    <Box>
      <PageHeader title="Data Classification" subtitle="Module J — ML-based classification with 50+ sensitive data patterns"
        action={<Button variant="contained" startIcon={<PlayArrow />}>Run Classification</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="PII Patterns" value="50+" icon={<Fingerprint />} color="#9c27b0" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Records Classified" value="115K" icon={<Category />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg Confidence" value="93%" icon={<Category />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Data Sources" value="149" icon={<Category />} color="#ff9800" /></Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {classificationLevels.map(cl => (
          <Grid item xs={6} sm={3} key={cl.level}>
            <Card><CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" fontWeight={700} color={cl.color}>{cl.count}</Typography>
              <Typography variant="body2" color="text.secondary">{cl.level}</Typography>
              <LinearProgress variant="determinate" value={cl.pct} sx={{ mt: 1, height: 6, borderRadius: 3, '& .MuiLinearProgress-bar': { backgroundColor: cl.color } }} />
            </CardContent></Card>
          </Grid>
        ))}
      </Grid>
      <Card>
        <CardContent>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}><Tab label="PII Patterns" /><Tab label="Classification Rules" /><Tab label="Scan History" /></Tabs>
          <TableContainer>
            <Table>
              <TableHead><TableRow><TableCell>Pattern</TableCell><TableCell align="right">Detections</TableCell><TableCell align="right">Confidence</TableCell><TableCell align="right">Sources</TableCell><TableCell>Distribution</TableCell></TableRow></TableHead>
              <TableBody>
                {piiPatterns.map(p => (
                  <TableRow key={p.pattern} hover>
                    <TableCell><Box display="flex" alignItems="center" gap={1}><Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.light' }}>{p.icon}</Avatar><Typography variant="body2" fontWeight={500}>{p.pattern}</Typography></Box></TableCell>
                    <TableCell align="right"><Typography fontWeight={600}>{p.count.toLocaleString()}</Typography></TableCell>
                    <TableCell align="right"><Chip label={`${p.confidence}%`} size="small" color={p.confidence >= 95 ? 'success' : p.confidence >= 90 ? 'warning' : 'default'} /></TableCell>
                    <TableCell align="right">{p.sources}</TableCell>
                    <TableCell><LinearProgress variant="determinate" value={p.confidence} sx={{ height: 6, borderRadius: 3 }} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
