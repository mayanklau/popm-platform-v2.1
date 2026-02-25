import React from 'react';
import { Box, Typography, Button, Breadcrumbs, Link } from '@mui/material';
import { Add, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; path?: string }[];
  actions?: React.ReactNode;
  onAdd?: () => void;
  addLabel?: string;
  backPath?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, breadcrumbs, actions, onAdd, addLabel, backPath }) => {
  const navigate = useNavigate();
  return (
    <Box sx={{ mb: 3 }}>
      {breadcrumbs && (
        <Breadcrumbs sx={{ mb: 1 }}>
          {breadcrumbs.map((bc, i) => (
            bc.path ? (
              <Link key={i} underline="hover" color="inherit" onClick={() => navigate(bc.path!)} sx={{ cursor: 'pointer' }}>
                {bc.label}
              </Link>
            ) : (
              <Typography key={i} color="text.primary" variant="body2">{bc.label}</Typography>
            )
          ))}
        </Breadcrumbs>
      )}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {backPath && (
            <Button startIcon={<ArrowBack />} onClick={() => navigate(backPath)} size="small">Back</Button>
          )}
          <Box>
            <Typography variant="h4">{title}</Typography>
            {subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {actions}
          {onAdd && (
            <Button variant="contained" startIcon={<Add />} onClick={onAdd}>{addLabel || 'Add New'}</Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default PageHeader;
