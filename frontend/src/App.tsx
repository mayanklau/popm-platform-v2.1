import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline, CircularProgress, Box } from '@mui/material';
import { SnackbarProvider } from 'notistack';
import { store } from './store';
import { theme } from './styles/theme';
import MainLayout from './components/layout/MainLayout';

const Loading = () => (
  <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
    <CircularProgress size={48} />
  </Box>
);

// Lazy-loaded pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage'));
const AssetsPage = lazy(() => import('./pages/assets/AssetsPage'));
const ClassificationsPage = lazy(() => import('./pages/classifications/ClassificationsPage'));
const DfdPage = lazy(() => import('./pages/dfd/DfdPage'));
const RopaPage = lazy(() => import('./pages/ropa/RopaPage'));
const ThreatsPage = lazy(() => import('./pages/threats/ThreatsPage'));
const RisksPage = lazy(() => import('./pages/risks/RisksPage'));
const RiskQuantPage = lazy(() => import('./pages/risk-quantification/RiskQuantPage'));
const AttackPathsPage = lazy(() => import('./pages/attack-paths/AttackPathsPage'));
const DpiaPage = lazy(() => import('./pages/dpia/DpiaPage'));
const AiGovernancePage = lazy(() => import('./pages/ai-governance/AiGovernancePage'));
const PetsPage = lazy(() => import('./pages/pets/PetsPage'));
const PoliciesPage = lazy(() => import('./pages/policies/PoliciesPage'));
const CompliancePage = lazy(() => import('./pages/compliance/CompliancePage'));
const RegionalCompliancePage = lazy(() => import('./pages/regional-compliance/RegionalCompliancePage'));
const VendorsPage = lazy(() => import('./pages/vendors/VendorsPage'));
const DsarsPage = lazy(() => import('./pages/dsars/DsarsPage'));
const CookieConsentPage = lazy(() => import('./pages/cookie-consent/CookieConsentPage'));
const MonitoringPage = lazy(() => import('./pages/monitoring/MonitoringPage'));
const RemediationPage = lazy(() => import('./pages/remediation/RemediationPage'));
const ReportingPage = lazy(() => import('./pages/reporting/ReportingPage'));
const InsiderRiskPage = lazy(() => import('./pages/insider-risk/InsiderRiskPage'));
const UsersPage = lazy(() => import('./pages/users/UsersPage'));
const SettingsPage = lazy(() => import('./pages/settings/SettingsPage'));

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <BrowserRouter>
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Navigate to="/dashboard" replace />} />
                  <Route path="dashboard" element={<DashboardPage />} />
                  <Route path="assets" element={<AssetsPage />} />
                  <Route path="classifications" element={<ClassificationsPage />} />
                  <Route path="data-flows" element={<DfdPage />} />
                  <Route path="ropa" element={<RopaPage />} />
                  <Route path="threats" element={<ThreatsPage />} />
                  <Route path="risks" element={<RisksPage />} />
                  <Route path="risk-quantification" element={<RiskQuantPage />} />
                  <Route path="attack-paths" element={<AttackPathsPage />} />
                  <Route path="dpia" element={<DpiaPage />} />
                  <Route path="ai-governance" element={<AiGovernancePage />} />
                  <Route path="pets" element={<PetsPage />} />
                  <Route path="policies" element={<PoliciesPage />} />
                  <Route path="compliance" element={<CompliancePage />} />
                  <Route path="regional-compliance" element={<RegionalCompliancePage />} />
                  <Route path="vendors" element={<VendorsPage />} />
                  <Route path="dsars" element={<DsarsPage />} />
                  <Route path="cookie-consent" element={<CookieConsentPage />} />
                  <Route path="monitoring" element={<MonitoringPage />} />
                  <Route path="remediation" element={<RemediationPage />} />
                  <Route path="reporting" element={<ReportingPage />} />
                  <Route path="insider-risk" element={<InsiderRiskPage />} />
                  <Route path="users" element={<UsersPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </SnackbarProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
