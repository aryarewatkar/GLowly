import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Toast from './components/Toast';
import Auth from './pages/Auth';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import MoodTracker from './pages/MoodTracker';
import SelfCare from './pages/SelfCare';
import Journal from './pages/Journal';
import Explore from './pages/Explore';
import Profile from './pages/Profile';

function FullScreenLoader() {
  return (
    <div className="min-h-dvh bg-[#F6F2FF] flex flex-col items-center justify-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-[#EAE0FF] text-[#7B4CE2] flex items-center justify-center animate-pulse">
        <Sparkles className="w-6 h-6" />
      </div>
      <p className="font-script text-3xl text-[#7B4CE2]">Glowly</p>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, authLoading, user } = useApp();
  if (authLoading) return <FullScreenLoader />;
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }
  if (!user.focusAreas || user.focusAreas.length === 0) {
    return <Navigate to="/onboarding" replace />;
  }
  return children;
}

function OnboardingRoute({ children }) {
  const { isAuthenticated, authLoading } = useApp();
  if (authLoading) return <FullScreenLoader />;
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }
  return children;
}

function AuthRoute({ children }) {
  const { isAuthenticated, authLoading } = useApp();
  if (authLoading) return <FullScreenLoader />;
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/welcome" element={<Navigate to="/auth" replace />} />
      <Route
        path="/auth"
        element={
          <AuthRoute>
            <Auth />
          </AuthRoute>
        }
      />
      <Route
        path="/onboarding"
        element={
          <OnboardingRoute>
            <Onboarding />
          </OnboardingRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="mood" element={<MoodTracker />} />
        <Route path="self-care" element={<SelfCare />} />
        <Route path="journal" element={<Journal />} />
        <Route path="explore" element={<Explore />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}
