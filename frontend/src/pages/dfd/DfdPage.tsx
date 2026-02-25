import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, List, ListItem, ListItemIcon, ListItemText, IconButton, Divider, Avatar } from '@mui/material';
import { Add, AccountTree, Share, Edit, Visibility, Group, History, Lock } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const mockDfds = [
  { id: 1, name: 'Customer Data Processing Flow', version: '2.3', nodes: 14, edges: 18, trustBoundaries: 3, status: 'published', updatedAt: '2026-02-20', owner: 'Privacy Team', collaborators: 4 },
  { id: 2, name: 'HR Employee Data Flow', version: '1.8', nodes: 11, edges: 15, trustBoundaries: 2, status: 'draft', updatedAt: '2026-02-18', owner: 'HR Ops', collaborators: 2 },
  { id: 3, name: 'Payment Processing Pipeline', version: '3.1', nodes: 19, edges: 24, trustBoundaries: 5, status: 'published', updatedAt: '2026-02-22', owner: 'Engineering', collaborators: 6 },
  { id: 4, name: 'Marketing Analytics Flow', version: '1.2', nodes: 8, edges: 10, trustBoundaries: 2, status: 'review', updatedAt: '2026-02-15', owner: 'Marketing', collaborators: 3 },
  { id: 5, name: 'Third-party Data Sharing', version: '2.0', nodes: 12, edges: 16, trustBoundaries: 4, status: 'published', updatedAt: '2026-02-21', owner: 'Legal', collaborators: 5 },
];

export default function DfdPage() {
  return (
    <Box>
      <PageHeader title="Data Flow Diagrams" subtitle="Module M — Visual DFD editor with real-time collaboration and versioning"
        action={<Button variant="contained" startIcon={<Add />}>New DFD</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total DFDs" value={mockDfds.length} icon={<AccountTree />} color="#1976d2" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Published" value={mockDfds.filter(d => d.status === 'published').length} icon={<Visibility />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Trust Boundaries" value={mockDfds.reduce((s, d) => s + d.trustBoundaries, 0)} icon={<Lock />} color="#ff9800" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Collaborators" value={mockDfds.reduce((s, d) => s + d.collaborators, 0)} icon={<Group />} color="#9c27b0" /></Grid>
      </Grid>
      <Grid container spacing={2}>
        {mockDfds.map(dfd => (
          <Grid item xs={12} md={6} key={dfd.id}>
            <Card sx={{ '&:hover': { boxShadow: 4 }, transition: 'box-shadow 0.2s' }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="start">
                  <Box>
                    <Typography variant="h6" fontWeight={600}>{dfd.name}</Typography>
                    <Typography variant="caption" color="text.secondary">v{dfd.version} · Updated {dfd.updatedAt} · {dfd.owner}</Typography>
                  </Box>
                  <Chip label={dfd.status} size="small" color={dfd.status === 'published' ? 'success' : dfd.status === 'review' ? 'warning' : 'default'} />
                </Box>
                <Divider sx={{ my: 1.5 }} />
                <Box display="flex" gap={3}>
                  <Typography variant="body2"><strong>{dfd.nodes}</strong> nodes</Typography>
                  <Typography variant="body2"><strong>{dfd.edges}</strong> edges</Typography>
                  <Typography variant="body2"><strong>{dfd.trustBoundaries}</strong> trust boundaries</Typography>
                </Box>
                <Box display="flex" justifyContent="flex-end" mt={1} gap={0.5}>
                  <IconButton size="small"><Edit /></IconButton><IconButton size="small"><Share /></IconButton><IconButton size="small"><History /></IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
