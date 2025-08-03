import React from 'react';
import ApiTestPanel from '../components/ApiTestPanel';

const ApiTest = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            🧪 Tests API Frontend-Backend
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Testez l'intégration entre le frontend React et le backend Spring Boot
          </p>
        </div>
        
        <ApiTestPanel />
      </div>
    </div>
  );
};

export default ApiTest; 