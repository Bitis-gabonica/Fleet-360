// Configuration Clerk
export const clerkConfig = {
  publishableKey: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
  // Configuration pour les organisations
  organization: {
    createOrganization: {
      enabled: true,
      afterCreateOrganizationUrl: '/dashboard',
    },
    afterLeaveOrganizationUrl: '/dashboard',
    afterSelectOrganizationUrl: '/dashboard',
  },
  // Configuration pour l'authentification
  signIn: {
    afterSignInUrl: '/dashboard',
    redirectUrl: '/dashboard',
  },
  signUp: {
    afterSignUpUrl: '/client-type-selection',
    redirectUrl: '/client-type-selection',
  },
  // Configuration pour les rôles et permissions
  userProfile: {
    appearance: {
      elements: {
        formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-700',
        card: 'shadow-lg',
      },
    },
  },
};

// Rôles disponibles dans l'application
export const ROLES = {
  ADMIN: 'admin',
  AGENT: 'agent',
  SUPERVISOR: 'supervisor',
  CLIENT_C: 'client_c',
  CLIENT_BUSINESS: 'client_business',
};

// Permissions par rôle
export const PERMISSIONS = {
  [ROLES.ADMIN]: [
    'manage_users',
    'manage_organizations',
    'view_all_vehicles',
    'manage_vehicles',
    'view_all_drivers',
    'manage_drivers',
    'view_all_reports',
    'manage_maintenance',
    'view_all_tracking',
    'manage_subscriptions',
  ],
  [ROLES.AGENT]: [
    'view_assigned_vehicles',
    'view_assigned_drivers',
    'view_reports',
    'view_tracking',
  ],
  [ROLES.SUPERVISOR]: [
    'view_team_vehicles',
    'view_team_drivers',
    'view_team_reports',
    'manage_team_maintenance',
    'view_team_tracking',
  ],
  [ROLES.CLIENT_C]: [
    'view_own_vehicles',
    'view_own_drivers',
    'view_own_reports',
    'view_own_tracking',
  ],
  [ROLES.CLIENT_BUSINESS]: [
    'view_organization_vehicles',
    'view_organization_drivers',
    'view_organization_reports',
    'view_organization_tracking',
    'manage_organization_subscriptions',
  ],
};

// Vérifier si un utilisateur a une permission spécifique
export const hasPermission = (user, permission) => {
  if (!user) return false;
  
  const userRole = user.publicMetadata?.role || user.unsafeMetadata?.role;
  const userPermissions = PERMISSIONS[userRole] || [];
  
  return userPermissions.includes(permission);
};

// Vérifier si un utilisateur a un rôle spécifique
export const hasRole = (user, role) => {
  if (!user) return false;
  
  const userRole = user.publicMetadata?.role || user.unsafeMetadata?.role;
  return userRole === role;
}; 