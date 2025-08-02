import React, { useState } from 'react';
import { useUser, useOrganization } from '@clerk/clerk-react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import { UserProfile } from '@clerk/clerk-react';
import { 
  User, 
  Building, 
  Shield, 
  Settings, 
  LogOut,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const UserProfileComponent = () => {
  const { user } = useUser();
  const { organization } = useOrganization();
  const { logout, getUserRole, isAdmin, isClientBusiness, isClientC } = useClerkAuth();
  const [showProfile, setShowProfile] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const userRole = getUserRole();
  const roleLabels = {
    admin: 'Administrateur',
    agent: 'Agent',
    supervisor: 'Superviseur',
    client_c: 'Client Individuel',
    client_business: 'Client Business'
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  return (
    <div className="relative">
      {/* Bouton utilisateur */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
          <span className="text-sm font-medium text-white">
            {user?.firstName?.charAt(0)?.toUpperCase() || 'U'}
          </span>
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {user?.fullName || 'Utilisateur'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {roleLabels[userRole] || 'Utilisateur'}
          </p>
        </div>
        {showDropdown ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>

      {/* Dropdown menu */}
      {showDropdown && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
                <span className="text-sm font-medium text-white">
                  {user?.firstName?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {user?.fullName || 'Utilisateur'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user?.primaryEmailAddress?.emailAddress}
                </p>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                  {roleLabels[userRole] || 'Utilisateur'}
                </p>
              </div>
            </div>
          </div>

          {/* Informations de l'organisation */}
          {organization && (
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <Building className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {organization.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Organisation
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Menu d'actions */}
          <div className="p-2">
            <button
              onClick={() => setShowProfile(true)}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Profil</span>
            </button>

            {isAdmin() && (
              <button
                onClick={() => window.location.href = '/admin'}
                className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
              >
                <Shield className="w-4 h-4" />
                <span>Administration</span>
              </button>
            )}

            <button
              onClick={() => window.location.href = '/settings'}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
            >
              <Settings className="w-4 h-4" />
              <span>Paramètres</span>
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal de profil utilisateur */}
      {showProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Profil utilisateur
              </h2>
              <button
                onClick={() => setShowProfile(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>
            <UserProfile 
              appearance={{
                elements: {
                  formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-700',
                  card: 'shadow-none',
                },
              }}
            />
          </div>
        </div>
      )}

      {/* Overlay pour fermer le dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  );
};

export default UserProfileComponent; 