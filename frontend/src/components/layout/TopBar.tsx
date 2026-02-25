import React from 'react';
import {
  AppBar, Toolbar, IconButton, Typography, Box, Badge, Avatar, Menu, MenuItem,
  Tooltip, InputBase, Chip,
} from '@mui/material';
import {
  Menu as MenuIcon, Notifications, Search, DarkMode, LightMode, Logout,
  Person, Settings,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { toggleSidebar, toggleDarkMode } from '@/store/uiSlice';

interface TopBarProps {
  onLogout: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onLogout }) => {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((state: RootState) => state.ui);
  const { user } = useSelector((state: RootState) => state.auth);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Toolbar>
        <IconButton edge="start" onClick={() => dispatch(toggleSidebar())} sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>

        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            display: 'flex', alignItems: 'center', bgcolor: 'action.hover',
            borderRadius: 2, px: 2, py: 0.5, maxWidth: 400, flex: 1,
          }}>
            <Search sx={{ color: 'text.secondary', mr: 1 }} />
            <InputBase placeholder="Search modules, assets, risks..." sx={{ flex: 1, fontSize: '0.9rem' }} />
          </Box>
          <Chip label="Production" color="success" size="small" variant="outlined" />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title="Toggle dark mode">
            <IconButton onClick={() => dispatch(toggleDarkMode())}>
              {darkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Notifications">
            <IconButton>
              <Badge badgeContent={3} color="error"><Notifications /></Badge>
            </IconButton>
          </Tooltip>
          <Tooltip title="Account">
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.85rem' }}>
                {user?.firstName?.[0] || 'U'}{user?.lastName?.[0] || ''}
              </Avatar>
            </IconButton>
          </Tooltip>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
            <MenuItem onClick={() => setAnchorEl(null)}><Person sx={{ mr: 1 }} /> Profile</MenuItem>
            <MenuItem onClick={() => setAnchorEl(null)}><Settings sx={{ mr: 1 }} /> Settings</MenuItem>
            <MenuItem onClick={() => { setAnchorEl(null); onLogout(); }}><Logout sx={{ mr: 1 }} /> Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
