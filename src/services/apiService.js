import { API_CONFIG, API_ENDPOINTS, buildApiUrl, addQueryParams } from '../config/api.js';

// Classe pour gérer les appels API
class ApiService {
  constructor() {
    this.baseUrl = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
    this.defaultHeaders = API_CONFIG.DEFAULT_HEADERS;
  }

  // Méthode générique pour faire des requêtes HTTP
  async request(endpoint, options = {}) {
    const url = buildApiUrl(endpoint);

    const config = {
      method: 'GET',
      headers: {
        ...this.defaultHeaders,
        ...options.headers,
      },
      timeout: this.timeout,
      ...options,
    };

    try {
      console.log(`🌐 API Request: ${config.method} ${url}`);

      const response = await fetch(url, config);

      console.log(`📡 API Response: ${response.status} ${response.statusText}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(`✅ API Success:`, data);

      return data;
    } catch (error) {
      console.error(`❌ API Error:`, error);
      throw error;
    }
  }

  // Méthodes pour l'authentification
  async registerUser(userData) {
    return this.request(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async verifyUser(clerkUserId) {
    const url = addQueryParams(API_ENDPOINTS.AUTH.VERIFY, { clerkUserId });
    return this.request(url);
  }

  async updateUser(clerkUserId, userData) {
    return this.request(`${API_ENDPOINTS.AUTH.UPDATE_USER}/${clerkUserId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // Méthodes pour les véhicules
  async getVehicles(organizationId) {
    const url = addQueryParams(API_ENDPOINTS.VEHICLES.LIST, { organizationId });
    return this.request(url);
  }

  async createVehicle(vehicleData) {
    return this.request(API_ENDPOINTS.VEHICLES.CREATE, {
      method: 'POST',
      body: JSON.stringify(vehicleData),
    });
  }

  async getVehicleById(id, organizationId) {
    const url = addQueryParams(API_ENDPOINTS.VEHICLES.GET_BY_ID(id), { organizationId });
    return this.request(url);
  }

  async updateVehicle(id, vehicleData) {
    return this.request(API_ENDPOINTS.VEHICLES.UPDATE(id), {
      method: 'PUT',
      body: JSON.stringify(vehicleData),
    });
  }

  async deleteVehicle(id) {
    return this.request(API_ENDPOINTS.VEHICLES.DELETE(id), {
      method: 'DELETE',
    });
  }

  async updateVehicleStatus(id, status) {
    const url = addQueryParams(API_ENDPOINTS.VEHICLES.UPDATE_STATUS(id), { status });
    return this.request(url, {
      method: 'PATCH',
    });
  }

  async getVehiclesByStatus(status, organizationId) {
    const url = addQueryParams(API_ENDPOINTS.VEHICLES.BY_STATUS(status), { organizationId });
    return this.request(url);
  }

  async getVehiclesByTenantType(tenantType, organizationId) {
    const url = addQueryParams(API_ENDPOINTS.VEHICLES.BY_TENANT_TYPE(tenantType), { organizationId });
    return this.request(url);
  }

  async countVehicles(organizationId) {
    const url = addQueryParams(API_ENDPOINTS.VEHICLES.COUNT, { organizationId });
    return this.request(url);
  }

  async countVehiclesByStatus(status, organizationId) {
    const url = addQueryParams(API_ENDPOINTS.VEHICLES.COUNT_BY_STATUS(status), { organizationId });
    return this.request(url);
  }


    async postOnboarding(onboardingData) {
        return this.request(API_ENDPOINTS.ONBOARDING, {
            method: 'POST',
            body: JSON.stringify(onboardingData),
        });
    }



  // Méthodes de test
  async testHealth() {
    return this.request(API_ENDPOINTS.TEST.HEALTH);
  }

  async testEntities() {
    return this.request(API_ENDPOINTS.TEST.ENTITIES);
  }

  async actuatorHealth() {
    return this.request(API_ENDPOINTS.ACTUATOR.HEALTH);
  }
}

// Instance singleton
export const apiService = new ApiService();

// Export par défaut
export default apiService;