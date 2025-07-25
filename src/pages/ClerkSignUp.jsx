import React, { useState } from 'react';
import { SignUp, useSignUp } from '@clerk/clerk-react';
import { clerkConfig } from '../config/clerk';

const ClerkSignUp = () => {
  const [clientType, setClientType] = useState('');
  const [showClientTypeSelection, setShowClientTypeSelection] = useState(false);
  const { signUp, isLoaded } = useSignUp();

  const handleClientTypeSelection = async (type) => {
    if (!isLoaded || !signUp) return;

    try {
      // Mettre à jour les métadonnées de l'utilisateur avec le type de client
      await signUp.update({
        unsafeMetadata: {
          clientType: type,
          role: type === 'business' ? 'client_business' : 'client_c'
        }
      });

      setClientType(type);
      setShowClientTypeSelection(false);
    } catch (error) {
      console.error('Erreur lors de la sélection du type de client:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Créer un compte Fleet360
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Rejoignez notre plateforme de gestion de flotte
          </p>
        </div>
        
        <div className="mt-8 space-y-6">
          <SignUp 
            appearance={{
              elements: {
                formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md',
                card: 'shadow-lg bg-white rounded-lg p-6',
                headerTitle: 'text-2xl font-bold text-gray-900',
                headerSubtitle: 'text-gray-600',
                socialButtonsBlockButton: 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50',
                formFieldInput: 'block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500',
                formFieldLabel: 'block text-sm font-medium text-gray-700',
                footerActionLink: 'text-indigo-600 hover:text-indigo-500',
              },
            }}
            redirectUrl={clerkConfig.signUp.afterSignUpUrl}
            routing="path"
            path="/sign-up"
            afterSignUpUrl="/client-type-selection"
          />
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Déjà un compte ?{' '}
            <a 
              href="/login" 
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Se connecter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

// Composant de sélection du type de client
export const ClientTypeSelection = () => {
  const [selectedType, setSelectedType] = useState('');
  const { signUp, isLoaded } = useSignUp();

  const handleSubmit = async () => {
    if (!isLoaded || !signUp || !selectedType) return;

    try {
      // Mettre à jour les métadonnées de l'utilisateur
      await signUp.update({
        unsafeMetadata: {
          clientType: selectedType,
          role: selectedType === 'business' ? 'client_business' : 'client_c'
        }
      });

      // Rediriger vers le dashboard
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Erreur lors de la mise à jour du type de client:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Type de compte
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Choisissez le type de compte qui correspond à vos besoins
          </p>
        </div>
        
        <div className="mt-8 space-y-6">
          <div className="bg-white shadow-lg rounded-lg p-6">
            <div className="space-y-4">
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedType === 'individual' 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedType('individual')}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="clientType"
                    value="individual"
                    checked={selectedType === 'individual'}
                    onChange={() => setSelectedType('individual')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <div className="ml-3">
                    <label className="text-lg font-medium text-gray-900">
                      Client C (Individuel)
                    </label>
                    <p className="text-sm text-gray-600">
                      Pour les particuliers qui gèrent leurs propres véhicules
                    </p>
                  </div>
                </div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedType === 'business' 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedType('business')}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="clientType"
                    value="business"
                    checked={selectedType === 'business'}
                    onChange={() => setSelectedType('business')}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <div className="ml-3">
                    <label className="text-lg font-medium text-gray-900">
                      Client Business (Entreprise)
                    </label>
                    <p className="text-sm text-gray-600">
                      Pour les entreprises avec une flotte de véhicules
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <button
                onClick={handleSubmit}
                disabled={!selectedType}
                className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                  selectedType 
                    ? 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500' 
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Continuer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClerkSignUp; 