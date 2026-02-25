import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress } from '@mui/material';
import { Cookie, Search, Public, CheckCircle, BarChart } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const categories = [
  { name: 'Necessary', count: 12, color: '#4caf50', pct: 100 },
  { name: 'Functional', count: 8, color: '#2196f3', pct: 72 },
  { name: 'Analytics', count: 15, color: '#ff9800', pct: 65 },
  { name: 'Marketing', count: 22, color: '#f44336', pct: 45 },
];

const consentRates = [
  { region: 'EU (GDPR)', necessary: 100, functional: 68, analytics: 52, marketing: 31, total: 62 },
  { region: 'US (CCPA)', necessary: 100, functional: 85, analytics: 78, marketing: 64, total: 82 },
  { region: 'UK (ICO)', necessary: 100, functional: 72, analytics: 58, marketing: 38, total: 67 },
  { region: 'India (DPDPA)', necessary: 100, functional: 80, analytics: 71, marketing: 55, total: 76 },
  { region: 'Brazil (LGPD)', necessary: 100, functional: 75, analytics: 62, marketing: 42, total: 70 },
];

export default function CookieConsentPage() {
  return (
    <Box>
      <PageHeader title="Cookie & Consent Management" subtitle="Module W — Auto cookie discovery, consent banners, jurisdiction-specific compliance"
        action={<Box display="flex" gap={1}><Button variant="outlined" startIcon={<Search />}>Scan Cookies</Button><Button variant="contained" startIcon={<Cookie />}>Configure Banner</Button></Box>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Cookies" value={categories.reduce((s, c) => s + c.count, 0)} icon={<Cookie />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Consent Rate" value="68%" icon={<CheckCircle />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Regions" value={consentRates.length} icon={<Public />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Marketing Opt-in" value="45%" icon={<BarChart />} color="#9c27b0" /></Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {categories.map(cat => (
          <Grid item xs={6} sm={3} key={cat.name}>
            <Card><CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h4" fontWeight={700} color={cat.color}>{cat.count}</Typography>
              <Typography variant="body2" color="text.secondary">{cat.name}</Typography>
              <Typography variant="caption">{cat.pct}% consent rate</Typography>
            </CardContent></Card>
          </Grid>
        ))}
      </Grid>
      <Card><CardContent>
        <Typography variant="h6" gutterBottom>Consent Rates by Region</Typography>
        <TableContainer>
          <Table>
            <TableHead><TableRow><TableCell>Region</TableCell><TableCell>Necessary</TableCell><TableCell>Functional</TableCell><TableCell>Analytics</TableCell><TableCell>Marketing</TableCell><TableCell>Overall</TableCell></TableRow></TableHead>
            <TableBody>
              {consentRates.map(r => (
                <TableRow key={r.region} hover>
                  <TableCell><Typography fontWeight={500}>{r.region}</Typography></TableCell>
                  {[r.necessary, r.functional, r.analytics, r.marketing].map((v, i) => (
                    <TableCell key={i}><Box display="flex" alignItems="center" gap={1}><LinearProgress variant="determinate" value={v} sx={{ flex: 1, height: 6, borderRadius: 3 }} /><Typography variant="caption">{v}%</Typography></Box></TableCell>
                  ))}
                  <TableCell><Chip label={`${r.total}%`} size="small" color={r.total >= 75 ? 'success' : r.total >= 60 ? 'warning' : 'error'} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
