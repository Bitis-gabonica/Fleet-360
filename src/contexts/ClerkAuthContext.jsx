import React, { createContext, useContext, useEffect, useState } from 'react';
import { useUser, useOrganization, useClerk } from '@clerk/clerk-react';
import { hasPermission, hasRole, ROLES } from '../config/clerk';

const ClerkAuthContext = createContext();

export const useClerkAuth = () => {
  const context = useContext(ClerkAuthContext);
  if (!context) {
    throw new Error('useClerkAuth must be used within a ClerkAuthProvider');
  }
  return context;
};

export const ClerkAuthProvider = ({ children }) => {
  const { user, isLoaded: userLoaded } = useUser();
  const { organization, isLoaded: orgLoaded } = useOrganization();
  const { signOut } = useClerk();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userLoaded && orgLoaded) {
      setLoading(false);
    }
  }, [userLoaded, orgLoaded]);

  const logout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Obtenir le rôle de l'utilisateur
  const getUserRole = () => {
    if (!user) return null;
    return user.publicMetadata?.role || user.unsafeMetadata?.role;
  };

  // Obtenir l'ID de l'organisation
  const getOrganizationId = () => {
    return organization?.id || null;
  };

  // Vérifier si l'utilisateur a une permission spécifique
  const checkPermission = (permission) => {
    return hasPermission(user, permission);
  };

  // Vérifier si l'utilisateur a un rôle spécifique
  const checkRole = (role) => {
    return hasRole(user, role);
  };

  // Obtenir les informations utilisateur formatées
  const getUserInfo = () => {
    if (!user) return null;
    
    return {
      id: user.id,
      email: user.primaryEmailAddress?.emailAddress,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      role: getUserRole(),
      organizationId: getOrganizationId(),
      organizationName: organization?.name,
      avatar: user.imageUrl,
      createdAt: user.createdAt,
    };
  };

  // Vérifier si l'utilisateur est un client business
  const isClientBusiness = () => {
    return checkRole(ROLES.CLIENT_BUSINESS);
  };

  // Vérifier si l'utilisateur est un client C
  const isClientC = () => {
    return checkRole(ROLES.CLIENT_C);
  };

  // Vérifier si l'utilisateur est un admin
  const isAdmin = () => {
    return checkRole(ROLES.ADMIN);
  };

  // Vérifier si l'utilisateur est un agent
  const isAgent = () => {
    return checkRole(ROLES.AGENT);
  };

  // Vérifier si l'utilisateur est un superviseur
  const isSupervisor = () => {
    return checkRole(ROLES.SUPERVISOR);
  };

  const value = {
    user: getUserInfo(),
    organization,
    loading,
    logout,
    isAuthenticated: !!user,
    getUserRole,
    getOrganizationId,
    checkPermission,
    checkRole,
    isClientBusiness,
    isClientC,
    isAdmin,
    isAgent,
    isSupervisor,
    // Propriétés de compatibilité avec l'ancien AuthContext
    isAdminValue: isAdmin(),
    isClient: isClientC() || isClientBusiness(),
  };

  return (
    <ClerkAuthContext.Provider value={value}>
      {children}
    </ClerkAuthContext.Provider>
  );
}; 