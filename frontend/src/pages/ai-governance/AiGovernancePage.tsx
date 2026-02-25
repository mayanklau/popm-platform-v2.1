import React, { useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, Chip, Tabs, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, LinearProgress } from '@mui/material';
import { Add, SmartToy, Gavel, BarChart, Psychology } from '@mui/icons-material';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';

const aiModels = [
  { id: 'AI-001', name: 'Customer Churn Predictor', type: 'Classification', riskCategory: 'limited', biasScore: 0.12, fairnessScore: 88, explainability: 'SHAP', euAiAct: 'compliant', status: 'production' },
  { id: 'AI-002', name: 'Credit Scoring Model', type: 'Regression', riskCategory: 'high', biasScore: 0.08, fairnessScore: 92, explainability: 'SHAP + LIME', euAiAct: 'review', status: 'production' },
  { id: 'AI-003', name: 'Employee Attrition Model', type: 'Classification', riskCategory: 'high', biasScore: 0.15, fairnessScore: 85, explainability: 'SHAP', euAiAct: 'compliant', status: 'staging' },
  { id: 'AI-004', name: 'Fraud Detection Engine', type: 'Anomaly Detection', riskCategory: 'high', biasScore: 0.05, fairnessScore: 95, explainability: 'Feature Importance', euAiAct: 'compliant', status: 'production' },
  { id: 'AI-005', name: 'Content Recommendation', type: 'Ranking', riskCategory: 'limited', biasScore: 0.22, fairnessScore: 78, explainability: 'SHAP', euAiAct: 'review', status: 'production' },
  { id: 'AI-006', name: 'Resume Screening', type: 'NLP', riskCategory: 'high', biasScore: 0.18, fairnessScore: 82, explainability: 'LIME', euAiAct: 'non_compliant', status: 'review' },
];

const riskColors: any = { minimal: 'success', limited: 'info', high: 'warning', unacceptable: 'error' };

export default function AiGovernancePage() {
  const [tab, setTab] = useState(0);
  return (
    <Box>
      <PageHeader title="AI Governance & Responsible AI" subtitle="Module R — Model inventory, fairness/bias assessment, EU AI Act compliance"
        action={<Button variant="contained" startIcon={<Add />}>Register Model</Button>} />
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="AI Models" value={aiModels.length} icon={<SmartToy />} color="#9c27b0" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="High Risk" value={aiModels.filter(m => m.riskCategory === 'high').length} icon={<Psychology />} color="#f44336" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Avg Fairness" value={`${Math.round(aiModels.reduce((s, m) => s + m.fairnessScore, 0) / aiModels.length)}%`} icon={<BarChart />} color="#4caf50" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="EU AI Act Compliant" value={aiModels.filter(m => m.euAiAct === 'compliant').length} icon={<Gavel />} color="#1976d2" /></Grid>
      </Grid>
      <Card><CardContent>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}><Tab label="Model Inventory" /><Tab label="Bias Assessment" /><Tab label="EU AI Act" /></Tabs>
        <TableContainer>
          <Table>
            <TableHead><TableRow><TableCell>ID</TableCell><TableCell>Model</TableCell><TableCell>Type</TableCell><TableCell>Risk Category</TableCell><TableCell>Bias Score</TableCell><TableCell>Fairness</TableCell><TableCell>Explainability</TableCell><TableCell>EU AI Act</TableCell></TableRow></TableHead>
            <TableBody>
              {aiModels.map(m => (
                <TableRow key={m.id} hover>
                  <TableCell><Typography variant="caption" fontFamily="monospace">{m.id}</Typography></TableCell>
                  <TableCell><Typography fontWeight={500}>{m.name}</Typography></TableCell>
                  <TableCell><Chip label={m.type} size="small" variant="outlined" /></TableCell>
                  <TableCell><Chip label={m.riskCategory} size="small" color={riskColors[m.riskCategory]} /></TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <LinearProgress variant="determinate" value={m.biasScore * 100} sx={{ flex: 1, height: 6, borderRadius: 3, '& .MuiLinearProgress-bar': { backgroundColor: m.biasScore > 0.15 ? '#f44336' : m.biasScore > 0.1 ? '#ff9800' : '#4caf50' } }} />
                      <Typography variant="caption">{m.biasScore}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell><Chip label={`${m.fairnessScore}%`} size="small" color={m.fairnessScore >= 90 ? 'success' : m.fairnessScore >= 80 ? 'warning' : 'error'} /></TableCell>
                  <TableCell>{m.explainability}</TableCell>
                  <TableCell><Chip label={m.euAiAct} size="small" color={m.euAiAct === 'compliant' ? 'success' : m.euAiAct === 'review' ? 'warning' : 'error'} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent></Card>
    </Box>
  );
}
