import React from 'react';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  DollarSign,
  Car,
  Users,
  MapPin,
  Calendar,
  FileText,
  Download
} from 'lucide-react';

const Reports = () => {
  const reportSections = [
    {
      id: 'overview',
      title: 'Vue d\'ensemble',
      icon: BarChart3,
      description: 'KPI essentiels et tendances globales',
      items: [
        'Disponibilité globale de la flotte',
        'Coût moyen par véhicule',
        'Performance environnementale (émissions CO2)',
        'Évolution des coûts sur 12 mois'
      ]
    },
    {
      id: 'vehicles',
      title: 'Performance Véhicules',
      icon: Car,
      description: 'Utilisation, consommation, maintenance',
      items: [
        'Temps d\'utilisation et kilométrage',
        'Consommation carburant par véhicule',
        'Alertes de maintenance et historique',
        'Coûts de maintenance préventive vs corrective'
      ]
    },
    {
      id: 'drivers',
      title: 'Performance Chauffeurs',
      icon: Users,
      description: 'Productivité, sécurité, éco-conduite',
      items: [
        'Nombre de courses par chauffeur',
        'Score d\'éco-conduite et comportement',
        'Infractions et incidents de sécurité',
        'Temps de travail et ponctualité'
      ]
    },
    {
      id: 'financial',
      title: 'Analyse Financière',
      icon: DollarSign,
      description: 'Coûts, rentabilité, optimisation',
      items: [
        'Coût par kilomètre et rentabilité',
        'Budget vs réalisé avec écarts',
        'ROI de la flotte',
        'Véhicules sous-utilisés (optimisation)'
      ]
    },
    {
      id: 'geolocation',
      title: 'Géolocalisation',
      icon: MapPin,
      description: 'Itinéraires, zones, optimisation trajets',
      items: [
        'Optimisation des trajets et distances',
        'Zones fréquemment visitées',
        'Temps d\'arrêt et géofencing',
        'Analyse des patterns de déplacement'
      ]
    },
    {
      id: 'compliance',
      title: 'Sécurité & Conformité',
      icon: FileText,
      description: 'Réglementaire, sécurité, formations',
      items: [
        'Accidents et violations du code',
        'Temps de conduite légaux',
        'Contrôles techniques et assurances',
        'Formations sécurité des chauffeurs'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Rapports et Statistiques</h1>
              <p className="text-gray-600 mt-1">
                Analyses détaillées pour optimiser votre gestion de flotte
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Calendar className="h-4 w-4 mr-2" />
                Période
              </button>
              <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Exporter
              </button>
            </div>
          </div>
        </div>

        {/* TODO Notice */}
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-blue-900">
                📊 Rapports et Statistiques - En Développement
              </h3>
              <p className="mt-2 text-blue-700">
                Cette section comprendra des analyses détaillées et des tableaux de bord interactifs pour optimiser votre gestion de flotte.
              </p>
            </div>
          </div>
        </div>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportSections.map((section) => (
            <div key={section.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <section.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {section.title}
                    </h3>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">
                {section.description}
              </p>
              
              <ul className="space-y-2">
                {section.items.map((item, index) => (
                  <li key={index} className="flex items-start text-sm text-gray-700">
                    <span className="h-1.5 w-1.5 bg-blue-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  À venir
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            🎯 Prochaines Étapes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Fonctionnalités Prévues</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Graphiques interactifs avec Recharts</li>
                <li>• Filtres par période, véhicule, chauffeur</li>
                <li>• Export PDF/Excel des rapports</li>
                <li>• Alertes automatiques sur KPI</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Technologies</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Recharts pour les graphiques</li>
                <li>• Date-fns pour les filtres temporels</li>
                <li>• jsPDF pour l'export PDF</li>
                <li>• Calculs en temps réel</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports; 