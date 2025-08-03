import React, { useState } from 'react';
import apiService from '../services/apiService.js';

const ApiTestPanel = () => {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState(null);

  const runTest = async (testName, testFunction) => {
    setLoading(prev => ({ ...prev, [testName]: true }));
    setError(null);
    
    try {
      const result = await testFunction();
      setResults(prev => ({ ...prev, [testName]: result }));
    } catch (err) {
      setError(`${testName}: ${err.message}`);
      setResults(prev => ({ ...prev, [testName]: { error: err.message } }));
    } finally {
      setLoading(prev => ({ ...prev, [testName]: false }));
    }
  };

  const tests = [
    {
      name: 'Test Health',
      function: () => apiService.testHealth(),
      description: 'Vérifier la santé de l\'API'
    },
    {
      name: 'Test Entities',
      function: () => apiService.testEntities(),
      description: 'Vérifier les entités configurées'
    },
    {
      name: 'Test Actuator Health',
      function: () => apiService.actuatorHealth(),
      description: 'Vérifier la santé via Actuator'
    },
    {
      name: 'Test Register User',
      function: () => apiService.registerUser({
        clerkUserId: 'test-frontend-123',
        organizationId: 'org-frontend-123',
        email: 'test@frontend.com',
        firstName: 'Frontend',
        lastName: 'Test',
        role: 'CLIENT_C',
        clientType: 'INDIVIDUAL'
      }),
      description: 'Créer un utilisateur de test'
    },
    {
      name: 'Test Verify User',
      function: () => apiService.verifyUser('test-frontend-123'),
      description: 'Vérifier l\'utilisateur créé'
    },
    {
      name: 'Test Create Vehicle',
      function: () => apiService.createVehicle({
        registrationNumber: 'FR-456-EF',
        brand: 'Peugeot',
        model: '208',
        year: 2021,
        organizationId: 'org-frontend-123',
        status: 'ACTIVE',
        fuelType: 'GASOLINE',
        tenantType: 'INDIVIDUAL',
        tenantId: 'test-frontend-123'
      }),
      description: 'Créer un véhicule de test'
    },
    {
      name: 'Test Get Vehicles',
      function: () => apiService.getVehicles('org-frontend-123'),
      description: 'Récupérer les véhicules de l\'organisation'
    }
  ];

  const runAllTests = async () => {
    for (const test of tests) {
      await runTest(test.name, test.function);
      // Petite pause entre les tests
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        🧪 Panel de Test API Frontend-Backend
      </h2>
      
      <div className="mb-6">
        <button
          onClick={runAllTests}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-4"
        >
          🚀 Lancer Tous les Tests
        </button>
        
        <button
          onClick={() => {
            setResults({});
            setError(null);
          }}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        >
          🗑️ Effacer les Résultats
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <strong>Erreur :</strong> {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tests.map((test) => (
          <div key={test.name} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {test.name}
              </h3>
              <button
                onClick={() => runTest(test.name, test.function)}
                disabled={loading[test.name]}
                className={`px-3 py-1 text-sm rounded ${
                  loading[test.name]
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-700'
                } text-white`}
              >
                {loading[test.name] ? '⏳' : '▶️'}
              </button>
            </div>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {test.description}
            </p>
            
            {results[test.name] && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded p-3">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Résultat :
                </h4>
                <pre className="text-xs text-gray-700 dark:text-gray-300 overflow-auto max-h-32">
                  {JSON.stringify(results[test.name], null, 2)}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
          📋 Instructions de Test
        </h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>• Cliquez sur "Lancer Tous les Tests" pour tester l'intégration complète</li>
          <li>• Ou cliquez sur les boutons individuels pour tester chaque endpoint</li>
          <li>• Vérifiez la console du navigateur pour voir les logs détaillés</li>
          <li>• Les tests créent des données de test dans la base de données</li>
        </ul>
      </div>
    </div>
  );
};

export default ApiTestPanel; 