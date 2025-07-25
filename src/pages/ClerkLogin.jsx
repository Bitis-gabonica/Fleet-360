import React from 'react';
import { SignIn } from '@clerk/clerk-react';
import { clerkConfig } from '../config/clerk';

const ClerkLogin = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Connexion à Fleet360
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Gérez votre flotte de véhicules en toute simplicité
          </p>
        </div>
        
        <div className="mt-8 space-y-6">
          <SignIn 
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
            redirectUrl={clerkConfig.signIn.afterSignInUrl}
            routing="path"
            path="/login"
          />
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Nouveau sur Fleet360 ?{' '}
            <a 
              href="/sign-up" 
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Créer un compte
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClerkLogin; 