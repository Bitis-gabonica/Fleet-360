import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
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
import Sidebar from './components/Sidebar';

// Composant de route protégée
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" />;
}

// Layout principal avec sidebar
function MainLayout({ children }) {
  const { user } = useAuth();
  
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
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        } />
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/vehicles" element={
          <PrivateRoute>
            <Vehicles />
          </PrivateRoute>
        } />
        <Route path="/subscriptions" element={
          <PrivateRoute>
            <Subscriptions />
          </PrivateRoute>
        } />
        <Route path="/drivers" element={
          <PrivateRoute>
            <Drivers />
          </PrivateRoute>
        } />
        <Route path="/maintenance" element={
          <PrivateRoute>
            <Maintenance />
          </PrivateRoute>
        } />
        <Route path="/reports" element={
          <PrivateRoute>
            <Reports />
          </PrivateRoute>
        } />
        <Route path="/tracking" element={
          <PrivateRoute>
            <Tracking />
          </PrivateRoute>
        } />
        <Route path="/history" element={
          <PrivateRoute>
            <History />
          </PrivateRoute>
        } />
        <Route path="/alerts" element={
          <PrivateRoute>
            <Alerts />
          </PrivateRoute>
        } />
        <Route path="/remote-control" element={
          <PrivateRoute>
            <RemoteControl />
          </PrivateRoute>
        } />
        <Route path="/settings" element={
          <PrivateRoute>
            <div className="p-8">
              <h1 className="text-2xl font-bold mb-4">Paramètres</h1>
              <p>Configuration de l'application.</p>
            </div>
          </PrivateRoute>
        } />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </MainLayout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
