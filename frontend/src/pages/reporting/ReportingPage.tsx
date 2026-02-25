import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, List, ListItem, ListItemIcon, ListItemText, IconButton, Divider } from '@mui/material';
import { Add, Assessment, TrendingUp, Download, PictureAsPdf, TableChart, Schedule } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const reports = [
  { id: 1, name: 'Executive Privacy Posture Report', type: 'executive', frequency: 'Monthly', lastRun: '2026-02-20', format: 'PDF', status: 'ready' },
  { id: 2, name: 'GDPR Compliance Dashboard', type: 'compliance', frequency: 'Weekly', lastRun: '2026-02-22', format: 'PDF', status: 'ready' },
  { id: 3, name: 'Risk Trend Analysis Q1 2026', type: 'trend', frequency: 'Quarterly', lastRun: '2026-01-31', format: 'PDF', status: 'ready' },
  { id: 4, name: 'DSAR Processing Report', type: 'operational', frequency: 'Monthly', lastRun: '2026-02-18', format: 'Excel', status: 'ready' },
  { id: 5, name: 'Vendor Risk Summary', type: 'vendor', frequency: 'Monthly', lastRun: '2026-02-15', format: 'PDF', status: 'generating' },
  { id: 6, name: 'Data Classification Inventory', type: 'inventory', frequency: 'Weekly', lastRun: '2026-02-23', format: 'Excel', status: 'ready' },
  { id: 7, name: 'Insider Risk Incidents', type: 'security', frequency: 'Daily', lastRun: '2026-02-24', format: 'PDF', status: 'ready' },
  { id: 8, name: 'AI Model Governance Report', type: 'ai', frequency: 'Monthly', lastRun: '2026-02-10', format: 'PDF', status: 'scheduled' },
];

export default function ReportingPage() {
  return (
    <Box>
      <PageHeader title="Analytics & Reporting" subtitle="Module F — Executive dashboards, trend analysis, custom reports"
        action={<Button variant="contained" startIcon={<Add />}>Create Report</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Reports" value={reports.length} icon={<Assessment />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Ready" value={reports.filter(r => r.status === 'ready').length} icon={<Assessment />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Scheduled" value={reports.filter(r => r.status === 'scheduled').length} icon={<Schedule />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Privacy Score" value="87/100" icon={<TrendingUp />} color="#9c27b0" /></Grid>
      </Grid>
      <Card><CardContent>
        <List>
          {reports.map((r, i) => (
            <React.Fragment key={r.id}>
              <ListItem secondaryAction={<Box display="flex" gap={0.5}>
                <Chip label={r.status} size="small" color={r.status === 'ready' ? 'success' : r.status === 'generating' ? 'warning' : 'default'} />
                <IconButton size="small"><Download /></IconButton>
              </Box>}>
                <ListItemIcon>{r.format === 'PDF' ? <PictureAsPdf color="error" /> : <TableChart color="primary" />}</ListItemIcon>
                <ListItemText primary={<Typography fontWeight={500}>{r.name}</Typography>} secondary={`${r.frequency} · Last run: ${r.lastRun} · ${r.format}`} />
              </ListItem>
              {i < reports.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </CardContent></Card>
    </Box>
  );
}
