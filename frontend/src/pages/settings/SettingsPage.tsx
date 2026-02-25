import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Switch, FormControlLabel, Divider, Grid, Tabs, Tab, List, ListItem, ListItemText, ListItemSecondaryAction } from '@mui/material';
import { Save, Security, Notifications, Palette, Storage } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';

export default function SettingsPage() {
  const [tab, setTab] = useState(0);
  return (
    <Box>
      <PageHeader title="Platform Settings" subtitle="Configure POPM platform settings and integrations" />
      <Card><CardContent>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
          <Tab icon={<Security />} label="Security" /><Tab icon={<Notifications />} label="Notifications" /><Tab icon={<Palette />} label="Appearance" /><Tab icon={<Storage />} label="Data" />
        </Tabs>
        {tab === 0 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>Authentication</Typography>
              <FormControlLabel control={<Switch defaultChecked />} label="Require MFA for all users" />
              <FormControlLabel control={<Switch defaultChecked />} label="Enforce password complexity" />
              <TextField fullWidth label="Session Timeout (minutes)" defaultValue="30" size="small" sx={{ mt: 2 }} />
              <TextField fullWidth label="Max Failed Login Attempts" defaultValue="5" size="small" sx={{ mt: 2 }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>API Security</Typography>
              <FormControlLabel control={<Switch defaultChecked />} label="Enable rate limiting" />
              <TextField fullWidth label="Rate Limit (requests/minute)" defaultValue="100" size="small" sx={{ mt: 2 }} />
              <FormControlLabel control={<Switch defaultChecked />} label="Enable CORS" />
            </Grid>
          </Grid>
        )}
        {tab === 1 && (
          <List>
            {['Critical Alerts', 'Compliance Breaches', 'DSAR Deadlines', 'Policy Updates', 'System Health'].map(item => (
              <ListItem key={item}><ListItemText primary={item} /><ListItemSecondaryAction><Switch defaultChecked /></ListItemSecondaryAction></ListItem>
            ))}
          </List>
        )}
        {tab === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>Theme</Typography>
              <FormControlLabel control={<Switch />} label="Dark mode" />
              <FormControlLabel control={<Switch defaultChecked />} label="Compact navigation" />
            </Grid>
          </Grid>
        )}
        {tab === 3 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>Data Retention</Typography>
              <TextField fullWidth label="Audit Log Retention (days)" defaultValue="365" size="small" sx={{ mt: 1 }} />
              <TextField fullWidth label="Alert History Retention (days)" defaultValue="90" size="small" sx={{ mt: 2 }} />
            </Grid>
          </Grid>
        )}
        <Box mt={3}><Button variant="contained" startIcon={<Save />}>Save Settings</Button></Box>
      </CardContent></Card>
    </Box>
  );
}
