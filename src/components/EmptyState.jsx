import React from 'react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import { 
  Car, 
  MapPin, 
  Plus, 
  Settings, 
  Users,
  Building,
  User
} from 'lucide-react';

const EmptyState = ({ onStartOnboarding }) => {
  const { user, isClientC, isClientBusiness, isAdmin } = useClerkAuth();

  const getEmptyStateContent = () => {
    if (isClientC()) {
      return {
        title: "Bienvenue dans Fleet360 !",
        subtitle: "Commencez par configurer votre véhicule pour le suivi en temps réel",
        icon: Car,
        actions: [
          {
            title: "Ajouter mon véhicule",
            description: "Configurez votre premier véhicule avec GPS",
            icon: Car,
            action: onStartOnboarding,
            primary: true
          },
          {
            title: "Voir la démo",
            description: "Découvrez les fonctionnalités avec des données d'exemple",
            icon: MapPin,
            action: () => window.location.href = '/demo'
          }
        ]
      };
    }

    if (isClientBusiness()) {
      return {
        title: "Bienvenue dans Fleet360 Business !",
        subtitle: "Configurez votre flotte pour une gestion optimale",
        icon: Building,
        actions: [
          {
            title: "Configurer ma flotte",
            description: "Ajoutez vos véhicules, chauffeurs et dispositifs",
            icon: Car,
            action: onStartOnboarding,
            primary: true
          },
          {
            title: "Inviter des utilisateurs",
            description: "Ajoutez des membres à votre équipe",
            icon: Users,
            action: () => window.location.href = '/team'
          },
          {
            title: "Voir la démo",
            description: "Découvrez les fonctionnalités avec des données d'exemple",
            icon: MapPin,
            action: () => window.location.href = '/demo'
          }
        ]
      };
    }

    if (isAdmin()) {
      return {
        title: "Administration Fleet360",
        subtitle: "Gérez les clients et surveillez l'ensemble de la plateforme",
        icon: Settings,
        actions: [
          {
            title: "Gérer les clients",
            description: "Consultez et gérez tous les clients",
            icon: Users,
            action: () => window.location.href = '/admin/clients',
            primary: true
          },
          {
            title: "Statistiques globales",
            description: "Vue d'ensemble de la plateforme",
            icon: MapPin,
            action: () => window.location.href = '/admin/stats'
          },
          {
            title: "Configuration système",
            description: "Paramètres de la plateforme",
            icon: Settings,
            action: () => window.location.href = '/admin/settings'
          }
        ]
      };
    }

    return {
      title: "Bienvenue dans Fleet360 !",
      subtitle: "Commencez par configurer votre compte",
      icon: User,
      actions: [
        {
          title: "Commencer la configuration",
          description: "Configurez votre premier véhicule",
          icon: Car,
          action: onStartOnboarding,
          primary: true
        }
      ]
    };
  };

  const content = getEmptyStateContent();
  const IconComponent = content.icon;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <IconComponent className="w-12 h-12 text-indigo-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {content.title}
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.actions.map((action, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg border-2 border-dashed transition-all duration-200 hover:border-solid hover:shadow-lg cursor-pointer ${
                action.primary
                  ? 'border-indigo-300 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'
                  : 'border-gray-300 hover:border-gray-500 hover:bg-gray-50 dark:border-gray-600 dark:hover:border-gray-400 dark:hover:bg-gray-800'
              }`}
              onClick={action.action}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  action.primary
                    ? 'bg-indigo-100 dark:bg-indigo-900/20'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  <action.icon className={`w-6 h-6 ${
                    action.primary ? 'text-indigo-600' : 'text-gray-600 dark:text-gray-400'
                  }`} />
                </div>
                
                <div className="flex-1 text-left">
                  <h3 className={`font-semibold ${
                    action.primary
                      ? 'text-indigo-900 dark:text-indigo-100'
                      : 'text-gray-900 dark:text-gray-100'
                  }`}>
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {action.description}
                  </p>
                </div>
                
                <Plus className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Fonctionnalités principales
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                  Suivi GPS en temps réel
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Localisez vos véhicules en temps réel avec précision
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Car className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                  Gestion de flotte
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Gérez vos véhicules, chauffeurs et maintenances
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Settings className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                  Capteurs intelligents
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Surveillez pression, carburant, température et plus
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState; 