import React from 'react';
import { Chip } from '@mui/material';

const STATUS_COLORS: Record<string, 'success' | 'error' | 'warning' | 'info' | 'default'> = {
  active: 'success', compliant: 'success', approved: 'success', completed: 'success', resolved: 'success',
  deployed: 'success', published: 'success', signed: 'success',
  critical: 'error', non_compliant: 'error', rejected: 'error', overdue: 'error', unacceptable: 'error',
  high: 'warning', medium: 'warning', partial: 'warning', in_progress: 'warning', processing: 'warning',
  investigating: 'warning', review: 'warning', under_review: 'warning', pending: 'warning',
  low: 'info', draft: 'info', identified: 'info', open: 'info', received: 'info', registered: 'info',
  minimal: 'info', limited: 'info',
  inactive: 'default', archived: 'default', dismissed: 'default', retired: 'default',
};

interface StatusChipProps {
  status: string;
  size?: 'small' | 'medium';
}

const StatusChip: React.FC<StatusChipProps> = ({ status, size = 'small' }) => (
  <Chip
    label={status.replace(/_/g, ' ').toUpperCase()}
    color={STATUS_COLORS[status] || 'default'}
    size={size}
    sx={{ fontWeight: 600, fontSize: '0.7rem' }}
  />
);

export default StatusChip;
