import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography, Box, Divider, Chip, Collapse } from '@mui/material';
import { Dashboard, Storage, Category, AccountTree, Description, BugReport, Assessment, Calculate, Route, Shield, SmartToy, Lock, Policy, Verified, Public, Business, Person, Cookie, Notifications, Build, BarChart, PersonSearch, People, Settings, ExpandLess, ExpandMore } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

const DRAWER_WIDTH = 260;

interface NavSection { title: string; tier: string; items: { label: string; path: string; icon: React.ReactNode; module?: string }[] }

const navSections: NavSection[] = [
  { title: '', tier: '', items: [{ label: 'Dashboard', path: '/dashboard', icon: <Dashboard /> }] },
  { title: 'Discovery & Classification', tier: 'T2', items: [
    { label: 'Asset Discovery', path: '/assets', icon: <Storage />, module: 'A' },
    { label: 'Data Classification', path: '/classifications', icon: <Category />, module: 'J' },
    { label: 'Data Flow Diagrams', path: '/data-flows', icon: <AccountTree />, module: 'M' },
    { label: 'ROPA Management', path: '/ropa', icon: <Description />, module: 'N' },
  ]},
  { title: 'Analysis & Assessment', tier: 'T3', items: [
    { label: 'Threat Modelling', path: '/threats', icon: <BugReport />, module: 'I' },
    { label: 'Risk Assessment', path: '/risks', icon: <Assessment />, module: 'B' },
    { label: 'Risk Quantification', path: '/risk-quantification', icon: <Calculate />, module: 'K' },
    { label: 'Attack Paths', path: '/attack-paths', icon: <Route />, module: 'P' },
    { label: 'DPIA', path: '/dpia', icon: <Shield />, module: 'Q' },
  ]},
  { title: 'AI & Privacy Enhancement', tier: 'T3.5', items: [
    { label: 'AI Governance', path: '/ai-governance', icon: <SmartToy />, module: 'R' },
    { label: 'Privacy Tech (PETs)', path: '/pets', icon: <Lock />, module: 'S' },
  ]},
  { title: 'Governance & Compliance', tier: 'T4', items: [
    { label: 'Policy Management', path: '/policies', icon: <Policy />, module: 'C' },
    { label: 'Compliance Automation', path: '/compliance', icon: <Verified />, module: 'L' },
    { label: 'Regional Compliance', path: '/regional-compliance', icon: <Public />, module: 'O' },
  ]},
  { title: 'Risk & Consent', tier: 'T4.5', items: [
    { label: 'Vendor Risk', path: '/vendors', icon: <Business />, module: 'T' },
    { label: 'Data Subject Rights', path: '/dsars', icon: <Person />, module: 'U' },
    { label: 'Cookie & Consent', path: '/cookie-consent', icon: <Cookie />, module: 'W' },
  ]},
  { title: 'Operations', tier: 'T5', items: [
    { label: 'Monitoring', path: '/monitoring', icon: <Notifications />, module: 'D' },
    { label: 'Remediation', path: '/remediation', icon: <Build />, module: 'E' },
    { label: 'Reporting', path: '/reporting', icon: <BarChart />, module: 'F' },
  ]},
  { title: 'Threat Detection', tier: 'T5.5', items: [
    { label: 'Insider Risk', path: '/insider-risk', icon: <PersonSearch />, module: 'V' },
  ]},
  { title: 'Administration', tier: '', items: [
    { label: 'Users', path: '/users', icon: <People />, module: 'H' },
    { label: 'Settings', path: '/settings', icon: <Settings /> },
  ]},
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const sidebarOpen = useSelector((state: RootState) => state.ui.sidebarOpen);

  return (
    <Drawer variant="persistent" open={sidebarOpen} sx={{ width: DRAWER_WIDTH, flexShrink: 0,
      '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', borderRight: '1px solid', borderColor: 'divider' }
    }}>
      <Toolbar>
        <Box display="flex" alignItems="center" gap={1}>
          <Shield color="primary" />
          <Typography variant="h6" fontWeight={700} color="primary">POPM</Typography>
          <Chip label="v2.1" size="small" color="primary" variant="outlined" />
        </Box>
      </Toolbar>
      <Divider />
      <Box sx={{ overflow: 'auto', py: 1 }}>
        {navSections.map((section, si) => (
          <React.Fragment key={si}>
            {section.title && (
              <Box px={2} pt={si > 1 ? 1.5 : 0.5} pb={0.5}>
                <Typography variant="overline" color="text.secondary" fontSize="0.65rem" letterSpacing={1}>
                  {section.tier && <Chip label={section.tier} size="small" sx={{ height: 16, fontSize: '0.6rem', mr: 0.5 }} />}
                  {section.title}
                </Typography>
              </Box>
            )}
            <List dense disablePadding>
              {section.items.map(item => (
                <ListItem key={item.path} disablePadding>
                  <ListItemButton selected={location.pathname === item.path} onClick={() => navigate(item.path)}
                    sx={{ py: 0.6, px: 2, '&.Mui-selected': { bgcolor: 'primary.50', borderRight: 3, borderColor: 'primary.main' } }}>
                    <ListItemIcon sx={{ minWidth: 36, color: location.pathname === item.path ? 'primary.main' : 'text.secondary' }}>{item.icon}</ListItemIcon>
                    <ListItemText primary={<Typography variant="body2" fontSize="0.82rem">{item.label}</Typography>} />
                    {item.module && <Typography variant="caption" color="text.disabled" fontSize="0.65rem">{item.module}</Typography>}
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </React.Fragment>
        ))}
      </Box>
    </Drawer>
  );
}
