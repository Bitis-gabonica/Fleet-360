import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ClerkAuthProvider, useClerkAuth } from './contexts/ClerkAuthContext';
import { ClerkProtectedRoute, OrganizationProtectedRoute } from './components/ClerkProtectedRoute';
import ClerkLogin from './pages/ClerkLogin';
import ClerkSignUp, { ClientTypeSelection } from './pages/ClerkSignUp';
import ClerkCallback from './components/ClerkCallback';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Subscriptions from './pages/Subscriptions';
import Drivers from './pages/Drivers';
import Maintenance from './pages/Maintenance';
import Reports from './pages/Reports';
import Tracking from './pages/Tracking';
import History from './pages/History';
import Alerts from './pages/Alerts';
import RemoteControl from './pages/RemoteControl';
import Services from './pages/Services';
import LiveTracking from './pages/LiveTracking';
import ApiTest from './pages/ApiTest';
import Sidebar from './components/Sidebar';

// Layout principal avec sidebar
function MainLayout({ children }) {
  const { user } = useClerkAuth();
  
  // Afficher la sidebar seulement si l'utilisateur est connecté
  const showSidebar = !!user;
  
  return (
    <div className="min-h-screen bg-gray-50">
      {showSidebar && <Sidebar />}
      <main className={showSidebar ? 'lg:pl-72' : ''}>
        {children}
      </main>
    </div>
  );
}

// Composant principal de l'application
function AppContent() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/login" element={<ClerkLogin />} />
        <Route path="/sign-up" element={<ClerkSignUp />} />
        <Route path="/client-type-selection" element={<ClientTypeSelection />} />
        <Route path="/login/sso-callback" element={<ClerkCallback />} />
        <Route path="/sign-up/sso-callback" element={<ClerkCallback />} />
        <Route path="/sso-callback" element={<ClerkCallback />} />
        <Route path="/profile" element={
          <ClerkProtectedRoute>
            <Profile />
          </ClerkProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ClerkProtectedRoute>
            <Dashboard />
          </ClerkProtectedRoute>
        } />
        <Route path="/vehicles" element={
          <ClerkProtectedRoute requiredPermission="view_own_vehicles">
            <Vehicles />
          </ClerkProtectedRoute>
        } />
        <Route path="/subscriptions" element={
          <ClerkProtectedRoute requiredPermission="manage_subscriptions">
            <Subscriptions />
          </ClerkProtectedRoute>
        } />
        <Route path="/drivers" element={
          <ClerkProtectedRoute requiredPermission="view_own_drivers">
            <Drivers />
          </ClerkProtectedRoute>
        } />
        <Route path="/maintenance" element={
          <ClerkProtectedRoute requiredPermission="manage_maintenance">
            <Maintenance />
          </ClerkProtectedRoute>
        } />
        <Route path="/reports" element={
          <ClerkProtectedRoute requiredPermission="view_all_reports">
            <Reports />
          </ClerkProtectedRoute>
        } />
        <Route path="/tracking" element={
          <ClerkProtectedRoute requiredPermission="view_own_tracking">
            <Tracking />
          </ClerkProtectedRoute>
        } />
        <Route path="/history" element={
          <ClerkProtectedRoute requiredPermission="view_own_tracking">
            <History />
          </ClerkProtectedRoute>
        } />
        <Route path="/alerts" element={
          <ClerkProtectedRoute requiredPermission="view_all_reports">
            <Alerts />
          </ClerkProtectedRoute>
        } />
        <Route path="/remote-control" element={
          <ClerkProtectedRoute requiredPermission="view_own_tracking">
            <RemoteControl />
          </ClerkProtectedRoute>
        } />
        <Route path="/services" element={
          <ClerkProtectedRoute>
            <Services />
          </ClerkProtectedRoute>
        } />
        <Route path="/live-tracking" element={
          <ClerkProtectedRoute requiredPermission="view_own_tracking">
            <LiveTracking />
          </ClerkProtectedRoute>
        } />
        <Route path="/api-test" element={
          <ClerkProtectedRoute>
            <ApiTest />
          </ClerkProtectedRoute>
        } />
        <Route path="/settings" element={
          <ClerkProtectedRoute>
            <div className="p-8">
              <h1 className="text-2xl font-bold mb-4">Paramètres</h1>
              <p>Configuration de l'application.</p>
            </div>
          </ClerkProtectedRoute>
        } />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </MainLayout>
  );
}

function App() {
  return (
    <ClerkAuthProvider>
      <AppContent />
    </ClerkAuthProvider>
  );
}

export default App;
