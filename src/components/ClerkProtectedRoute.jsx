import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';

// Composant de route protégée avec Clerk
export const ClerkProtectedRoute = ({ 
  children, 
  requiredPermission = null, 
  requiredRole = null,
  fallbackPath = '/login' 
}) => {
  const { isLoaded, isSignedIn } = useUser();
  const { loading, checkPermission, checkRole } = useClerkAuth();

  // Afficher un loader pendant le chargement
  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // Rediriger vers la page de connexion si non connecté
  if (!isSignedIn) {
    return <Navigate to={fallbackPath} replace />;
  }

  // Vérifier les permissions si spécifiées
  if (requiredPermission && !checkPermission(requiredPermission)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Accès refusé</h1>
          <p className="text-gray-600">
            Vous n'avez pas les permissions nécessaires pour accéder à cette page.
          </p>
        </div>
      </div>
    );
  }

  // Vérifier les rôles si spécifiés
  if (requiredRole && !checkRole(requiredRole)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Accès refusé</h1>
          <p className="text-gray-600">
            Vous n'avez pas le rôle nécessaire pour accéder à cette page.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

// Composant de route protégée pour les organisations
export const OrganizationProtectedRoute = ({ 
  children, 
  fallbackPath = '/dashboard' 
}) => {
  const { organization } = useClerkAuth();

  if (!organization) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Organisation requise</h1>
          <p className="text-gray-600">
            Cette page nécessite que vous soyez membre d'une organisation.
          </p>
          <button 
            onClick={() => window.location.href = fallbackPath}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Retour au dashboard
          </button>
        </div>
      </div>
    );
  }

  return children;
};

// Hook personnalisé pour vérifier les permissions dans les composants
export const usePermission = (permission) => {
  const { checkPermission } = useClerkAuth();
  return checkPermission(permission);
};

// Hook personnalisé pour vérifier les rôles dans les composants
export const useRole = (role) => {
  const { checkRole } = useClerkAuth();
  return checkRole(role);
}; 