// Configuration API Backend
export const API_CONFIG = {
  // URL de base de l'API (développement)
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  
  // Timeout pour les requêtes
  TIMEOUT: 10000,
  
  // Headers par défaut
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// Endpoints de l'API
export const API_ENDPOINTS = {
  // Authentification
  AUTH: {
    REGISTER: '/auth/register',
    VERIFY: '/auth/verify',
    UPDATE_USER: '/auth/user',
  },

    ONBOARDING: '/onboarding',


    // Véhicules
  VEHICLES: {
    LIST: '/vehicles',
    CREATE: '/vehicles',
    GET_BY_ID: (id) => `/vehicles/${id}`,
    UPDATE: (id) => `/vehicles/${id}`,
    DELETE: (id) => `/vehicles/${id}`,
    UPDATE_STATUS: (id) => `/vehicles/${id}/status`,
    BY_STATUS: (status) => `/vehicles/status/${status}`,
    BY_TENANT_TYPE: (type) => `/vehicles/tenant-type/${type}`,
    COUNT: '/vehicles/count',
    COUNT_BY_STATUS: (status) => `/vehicles/count/status/${status}`,
  },
  
  // Test
  TEST: {
    HEALTH: '/test/health',
    ENTITIES: '/test/entities',
  },
  
  // Actuator
  ACTUATOR: {
    HEALTH: '/actuator/health',
  },
};

// Fonction utilitaire pour construire l'URL complète
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Fonction utilitaire pour ajouter des paramètres de requête
export const addQueryParams = (url, params) => {
  if (!params || Object.keys(params).length === 0) {
    return url;
  }
  
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, value);
    }
  });
  
  return `${url}?${searchParams.toString()}`;
}; 