import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  sidebarOpen: boolean;
  darkMode: boolean;
  activeBreadcrumb: string[];
  notifications: { id: string; message: string; type: 'info' | 'warning' | 'error' | 'success' }[];
}

const initialState: UiState = {
  sidebarOpen: true,
  darkMode: false,
  activeBreadcrumb: [],
  notifications: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    setBreadcrumb(state, action: PayloadAction<string[]>) {
      state.activeBreadcrumb = action.payload;
    },
    addNotification(state, action: PayloadAction<{ message: string; type: 'info' | 'warning' | 'error' | 'success' }>) {
      state.notifications.push({ id: Date.now().toString(), ...action.payload });
    },
    removeNotification(state, action: PayloadAction<string>) {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
  },
});

export const { toggleSidebar, toggleDarkMode, setBreadcrumb, addNotification, removeNotification } = uiSlice.actions;
export default uiSlice.reducer;
