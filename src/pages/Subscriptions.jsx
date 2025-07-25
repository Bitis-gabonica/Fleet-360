import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Wrench, 
  Fuel, 
  Eye,
  Plus,
  Edit,
  History,
  Download,
  Info,
  Zap,
  Star,
  ArrowRight,
  Shield,
  Users,
  Truck
} from 'lucide-react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import { mockVehiclesList } from '../utils/mockData';

const Subscriptions = () => {
  const { user } = useClerkAuth();
  const [vehicles, setVehicles] = useState(mockVehiclesList);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('mensuel');
  const [selectedModules, setSelectedModules] = useState({
    gps: true,
    maintenance: false,
    carburant: false,
    surveillance: false
  });
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Données des modules avec tarification
  const modulesPricing = {
    gps: {
      name: 'GPS Tracking',
      description: 'Suivi en temps réel de la localisation',
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      monthlyPrice: 2500,
      features: ['Localisation en temps réel', 'Historique des trajets', 'Géofencing', 'Alertes de vitesse']
    },
    maintenance: {
      name: 'Maintenance',
      description: 'Planification et suivi des maintenances',
      icon: Wrench,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      monthlyPrice: 1500,
      features: ['Calendrier de maintenance', 'Alertes préventives', 'Suivi des coûts', 'Rapport détaillé']
    },
    carburant: {
      name: 'Gestion Carburant',
      description: 'Surveillance de la consommation',
      icon: Fuel,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      monthlyPrice: 2000,
      features: ['Monitoring consommation', 'Alertes de surconsommation', 'Rapport d\'économie', 'Prédiction de coûts']
    },
    surveillance: {
      name: 'Surveillance Avancée',
      description: 'Monitoring complet du véhicule',
      icon: Eye,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      monthlyPrice: 3000,
      features: ['Surveillance 24/7', 'Alertes sécurité', 'Contrôle à distance', 'Rapport comportement']
    }
  };

  // Plans d'abonnement
  const subscriptionPlans = {
    mensuel: {
      name: 'Mensuel',
      duration: '1 mois',
      discount: 0,
      popular: false
    },
    trimestriel: {
      name: 'Trimestriel',
      duration: '3 mois',
      discount: 0.10,
      popular: false
    },
    annuel: {
      name: 'Annuel',
      duration: '12 mois',
      discount: 0.20,
      popular: true
    }
  };

  // Historique des paiements (mockdata)
  const paymentHistory = [
    {
      id: 1,
      date: '2024-01-15',
      amount: 45000,
      plan: 'Annuel',
      vehicles: ['DK-1234-AB', 'DK-5678-CD'],
      status: 'payé',
      modules: ['gps', 'maintenance']
    },
    {
      id: 2,
      date: '2023-12-15',
      amount: 15000,
      plan: 'Mensuel',
      vehicles: ['DK-1234-AB'],
      status: 'payé',
      modules: ['gps']
    },
    {
      id: 3,
      date: '2023-11-15',
      amount: 15000,
      plan: 'Mensuel',
      vehicles: ['DK-1234-AB'],
      status: 'payé',
      modules: ['gps']
    }
  ];

  // Calculer le coût total
  const calculateTotalCost = () => {
    const basePrice = Object.entries(selectedModules)
      .filter(([key, isSelected]) => isSelected)
      .reduce((total, [key]) => total + modulesPricing[key].monthlyPrice, 0);
    
    const planMultiplier = selectedPlan === 'trimestriel' ? 3 : selectedPlan === 'annuel' ? 12 : 1;
    const discount = subscriptionPlans[selectedPlan].discount;
    
    const totalBeforeDiscount = basePrice * planMultiplier;
    const discountAmount = totalBeforeDiscount * discount;
    const finalPrice = totalBeforeDiscount - discountAmount;
    
    return {
      basePrice,
      planMultiplier,
      totalBeforeDiscount,
      discountAmount,
      finalPrice,
      discount
    };
  };

  // Obtenir le statut d'abonnement d'un véhicule
  const getSubscriptionStatus = (vehicle) => {
    const expDate = new Date(vehicle.dateFinAbonnement);
    const today = new Date();
    const diffTime = expDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { status: 'expiré', color: 'text-red-600', bgColor: 'bg-red-50', icon: XCircle };
    if (diffDays <= 7) return { status: 'expire bientôt', color: 'text-orange-600', bgColor: 'bg-orange-50', icon: AlertTriangle };
    if (diffDays <= 30) return { status: 'expire ce mois', color: 'text-yellow-600', bgColor: 'bg-yellow-50', icon: Clock };
    return { status: 'actif', color: 'text-green-600', bgColor: 'bg-green-50', icon: CheckCircle };
  };

  // Formater les prix
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  // Obtenir les statistiques d'abonnement
  const getSubscriptionStats = () => {
    const stats = {
      total: vehicles.length,
      actifs: 0,
      expirant: 0,
      expires: 0,
      coutMensuel: 0
    };

    vehicles.forEach(vehicle => {
      const status = getSubscriptionStatus(vehicle);
      if (status.status === 'actif') stats.actifs++;
      else if (status.status === 'expire bientôt' || status.status === 'expire ce mois') stats.expirant++;
      else stats.expires++;

      // Calculer le coût mensuel approximatif
      const activeModules = Object.entries(vehicle.modules).filter(([key, isActive]) => isActive);
      const vehicleCost = activeModules.reduce((total, [key]) => total + (modulesPricing[key]?.monthlyPrice || 0), 0);
      stats.coutMensuel += vehicleCost;
    });

    return stats;
  };

  const stats = getSubscriptionStats();
  const pricing = calculateTotalCost();

  const handleSubscribe = () => {
    if (!selectedVehicle) return;
    
    // Simuler la souscription
    const newEndDate = new Date();
    const planMultiplier = selectedPlan === 'trimestriel' ? 3 : selectedPlan === 'annuel' ? 12 : 1;
    newEndDate.setMonth(newEndDate.getMonth() + planMultiplier);
    
    setVehicles(vehicles.map(vehicle => 
      vehicle.id === selectedVehicle.id 
        ? {
            ...vehicle,
            modules: selectedModules,
            dateFinAbonnement: newEndDate.toISOString().split('T')[0],
            statut: 'Actif'
          }
        : vehicle
    ));
    
    setShowSubscriptionModal(false);
    setSelectedVehicle(null);
    
    // Ici vous pourriez ajouter une notification de succès
    console.log('Abonnement souscrit avec succès');
  };

  const handleRenewSubscription = (vehicle) => {
    setSelectedVehicle(vehicle);
    setSelectedModules(vehicle.modules);
    setShowSubscriptionModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Gestion des Abonnements</h1>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">
              Gérez vos abonnements et modules de suivi
            </p>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={() => setShowSubscriptionModal(true)}
              className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors"
            >
              <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Nouvel Abonnement</span>
              <span className="sm:hidden">Nouveau</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Truck className="h-5 w-5 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Véhicules</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Abonnements Actifs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.actifs}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Expirent Bientôt</p>
                <p className="text-2xl font-bold text-gray-900">{stats.expirant}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Coût Mensuel</p>
                <p className="text-2xl font-bold text-gray-900">{formatPrice(stats.coutMensuel)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {[
                { id: 'overview', name: 'Vue d\'ensemble', icon: Users },
                { id: 'pricing', name: 'Tarification', icon: DollarSign },
                { id: 'history', name: 'Historique', icon: History }
              ].map(tab => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Statut des Abonnements</h3>
                  <div className="space-y-4">
                    {vehicles.map(vehicle => {
                      const status = getSubscriptionStatus(vehicle);
                      const StatusIcon = status.icon;
                      
                      return (
                        <div key={vehicle.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Truck className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{vehicle.plaque}</p>
                              <p className="text-sm text-gray-600">{vehicle.modele}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <div className="flex items-center space-x-2">
                                <StatusIcon className={`h-4 w-4 ${status.color}`} />
                                <span className={`text-sm font-medium ${status.color}`}>
                                  {status.status}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500">
                                Expire le {new Date(vehicle.dateFinAbonnement).toLocaleDateString('fr-FR')}
                              </p>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleRenewSubscription(vehicle)}
                                className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
                              >
                                Renouveler
                              </button>
                              <button className="px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
                                Détails
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Pricing Tab */}
            {activeTab === 'pricing' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Modules Disponibles</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.entries(modulesPricing).map(([key, module]) => {
                      const IconComponent = module.icon;
                      return (
                        <div key={key} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-start space-x-3">
                            <div className={`p-2 rounded-lg ${module.bgColor}`}>
                              <IconComponent className={`h-5 w-5 ${module.color}`} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{module.name}</h4>
                              <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                              <p className="text-lg font-bold text-gray-900">{formatPrice(module.monthlyPrice)}/mois</p>
                              <ul className="mt-2 space-y-1">
                                {module.features.map((feature, index) => (
                                  <li key={index} className="flex items-center text-xs text-gray-600">
                                    <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Plans d'Abonnement</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {Object.entries(subscriptionPlans).map(([key, plan]) => (
                      <div key={key} className={`p-4 border-2 rounded-lg relative ${plan.popular ? 'border-blue-500' : 'border-gray-200'}`}>
                        {plan.popular && (
                          <div className="absolute top-0 right-0 bg-blue-500 text-white px-2 py-1 text-xs rounded-bl-lg rounded-tr-lg">
                            <Star className="h-3 w-3 inline mr-1" />
                            Populaire
                          </div>
                        )}
                        <h4 className="font-medium text-gray-900">{plan.name}</h4>
                        <p className="text-sm text-gray-600">{plan.duration}</p>
                        {plan.discount > 0 && (
                          <p className="text-sm font-medium text-green-600 mt-1">
                            -{Math.round(plan.discount * 100)}% de réduction
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* History Tab */}
            {activeTab === 'history' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Historique des Paiements</h3>
                  <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
                    <Download className="h-4 w-4" />
                    Exporter
                  </button>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Véhicules</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {paymentHistory.map(payment => (
                        <tr key={payment.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(payment.date).toLocaleDateString('fr-FR')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {payment.plan}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {payment.vehicles.join(', ')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {formatPrice(payment.amount)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {payment.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowSubscriptionModal(false)}></div>
            
            <div className="relative bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedVehicle ? `Renouveler - ${selectedVehicle.plaque}` : 'Nouvel Abonnement'}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Sélectionnez vos modules et votre plan d'abonnement
                </p>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Vehicle Selection */}
                {!selectedVehicle && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Sélectionner un véhicule</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {vehicles.map(vehicle => (
                        <button
                          key={vehicle.id}
                          onClick={() => setSelectedVehicle(vehicle)}
                          className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 text-left"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Truck className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{vehicle.plaque}</p>
                              <p className="text-sm text-gray-600">{vehicle.modele}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Module Selection */}
                {selectedVehicle && (
                  <>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Sélectionner les modules</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(modulesPricing).map(([key, module]) => {
                          const IconComponent = module.icon;
                          const isSelected = selectedModules[key];
                          
                          return (
                            <div
                              key={key}
                              onClick={() => setSelectedModules(prev => ({...prev, [key]: !prev[key]}))}
                              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <div className="flex items-start space-x-3">
                                <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-100' : module.bgColor}`}>
                                  <IconComponent className={`h-5 w-5 ${isSelected ? 'text-blue-600' : module.color}`} />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-medium text-gray-900">{module.name}</h4>
                                  <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                                  <p className="text-lg font-bold text-gray-900">{formatPrice(module.monthlyPrice)}/mois</p>
                                  {isSelected && (
                                    <CheckCircle className="h-5 w-5 text-blue-600 mt-2" />
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Plan Selection */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Choisir la durée</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {Object.entries(subscriptionPlans).map(([key, plan]) => (
                          <button
                            key={key}
                            onClick={() => setSelectedPlan(key)}
                            className={`p-4 border-2 rounded-lg relative ${
                              selectedPlan === key ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            {plan.popular && (
                              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-2 py-1 text-xs rounded">
                                Populaire
                              </div>
                            )}
                            <h4 className="font-medium text-gray-900">{plan.name}</h4>
                            <p className="text-sm text-gray-600">{plan.duration}</p>
                            {plan.discount > 0 && (
                              <p className="text-sm font-medium text-green-600 mt-1">
                                -{Math.round(plan.discount * 100)}% de réduction
                              </p>
                            )}
                            {selectedPlan === key && (
                              <CheckCircle className="h-5 w-5 text-blue-600 mt-2" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Pricing Summary */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Résumé du coût</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Coût mensuel des modules</span>
                          <span>{formatPrice(pricing.basePrice)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Durée ({subscriptionPlans[selectedPlan].name})</span>
                          <span>x{pricing.planMultiplier}</span>
                        </div>
                        {pricing.discount > 0 && (
                          <>
                            <div className="flex justify-between">
                              <span>Sous-total</span>
                              <span>{formatPrice(pricing.totalBeforeDiscount)}</span>
                            </div>
                            <div className="flex justify-between text-green-600">
                              <span>Réduction ({Math.round(pricing.discount * 100)}%)</span>
                              <span>-{formatPrice(pricing.discountAmount)}</span>
                            </div>
                          </>
                        )}
                        <div className="border-t pt-2">
                          <div className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span>{formatPrice(pricing.finalPrice)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
              
              <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                <button
                  onClick={() => setShowSubscriptionModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Annuler
                </button>
                {selectedVehicle && (
                  <button
                    onClick={handleSubscribe}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Confirmer l'abonnement</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subscriptions; 