import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ToastContainer from './components/ui/ToastContainer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import DashboardPage from './pages/DashboardPage';
import SilentShieldPage from './pages/SilentShieldPage';
import SafeRoutePage from './pages/SafeRoutePage';
import GuardianCirclePage from './pages/GuardianCirclePage';
import RakshaAiPage from './pages/RakshaAiPage';
import CampusRakshakPage from './pages/CampusRakshakPage';
import SafeSensePage from './pages/SafeSensePage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/silentshield"
            element={
              <ProtectedRoute>
                <SilentShieldPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/saferoute"
            element={
              <ProtectedRoute>
                <SafeRoutePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/guardians"
            element={
              <ProtectedRoute>
                <GuardianCirclePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/raksha-ai"
            element={
              <ProtectedRoute>
                <RakshaAiPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/campus"
            element={
              <ProtectedRoute>
                <CampusRakshakPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/safesense"
            element={
              <ProtectedRoute>
                <SafeSensePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfileSettingsPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
