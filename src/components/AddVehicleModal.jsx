import React, { useState } from 'react';
import { 
  X, 
  Car, 
  Hash, 
  Smartphone,
  MapPin,
  Wrench,
  Fuel,
  Eye,
  Check,
  AlertCircle
} from 'lucide-react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import { moduleLabels } from '../utils/mockData';

const AddVehicleModal = ({ isOpen, onClose, onSubmit }) => {
  const { user } = useClerkAuth();
  const [formData, setFormData] = useState({
    plaque: '',
    imei: '',
    modele: '',
    marque: '',
    annee: new Date().getFullYear(),
    modules: {
      gps: true, // GPS activé par défaut
      maintenance: false,
      carburant: false,
      surveillance: false
    }
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const moduleOptions = [
    {
      key: 'gps',
      label: 'GPS Tracking',
      description: 'Suivi en temps réel de la localisation',
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      recommended: true
    },
    {
      key: 'maintenance',
      label: 'Maintenance',
      description: 'Planification et suivi des maintenances',
      icon: Wrench,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      key: 'carburant',
      label: 'Gestion Carburant',
      description: 'Surveillance de la consommation',
      icon: Fuel,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      key: 'surveillance',
      label: 'Surveillance',
      description: 'Monitoring avancé du véhicule',
      icon: Eye,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const validateForm = () => {
    const newErrors = {};

    // Validation plaque
    if (!formData.plaque.trim()) {
      newErrors.plaque = 'La plaque d\'immatriculation est requise';
    } else if (!/^[A-Z]{2}-\d{4}-[A-Z]{2}$/.test(formData.plaque.toUpperCase())) {
      newErrors.plaque = 'Format invalide (ex: DK-1234-AB)';
    }

    // Validation IMEI
    if (!formData.imei.trim()) {
      newErrors.imei = 'Le numéro IMEI est requis';
    } else if (!/^\d{15}$/.test(formData.imei)) {
      newErrors.imei = 'L\'IMEI doit contenir exactement 15 chiffres';
    }

    // Validation modèle
    if (!formData.modele.trim()) {
      newErrors.modele = 'Le modèle est requis';
    }

    // Validation marque
    if (!formData.marque.trim()) {
      newErrors.marque = 'La marque est requise';
    }

    // Validation année
    const currentYear = new Date().getFullYear();
    if (formData.annee < 1990 || formData.annee > currentYear + 1) {
      newErrors.annee = `L'année doit être entre 1990 et ${currentYear + 1}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulation d'ajout - remplacer par appel API
      const newVehicle = {
        id: Date.now(), // ID temporaire
        plaque: formData.plaque.toUpperCase(),
        statut: 'Actif',
        modules: formData.modules,
        dateFinAbonnement: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // +1 an
        proprietaire: user?.nom || 'Client connecté',
        modele: `${formData.marque} ${formData.modele} ${formData.annee}`,
        imei: formData.imei,
        dateCreation: new Date().toISOString()
      };

      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulation délai
      
      onSubmit(newVehicle);
      
      // Reset form
      setFormData({
        plaque: '',
        imei: '',
        modele: '',
        marque: '',
        annee: new Date().getFullYear(),
        modules: {
          gps: true,
          maintenance: false,
          carburant: false,
          surveillance: false
        }
      });
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Erreur lors de l\'ajout du véhicule:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Supprimer l'erreur du champ modifié
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleModuleToggle = (moduleKey) => {
    setFormData(prev => ({
      ...prev,
      modules: {
        ...prev.modules,
        [moduleKey]: !prev.modules[moduleKey]
      }
    }));
  };

  const formatPlaque = (value) => {
    // Auto-formatting pour la plaque (XX-0000-XX)
    const cleaned = value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    let formatted = cleaned;
    
    if (cleaned.length >= 2) {
      formatted = cleaned.slice(0, 2) + '-' + cleaned.slice(2);
    }
    if (cleaned.length >= 6) {
      formatted = cleaned.slice(0, 2) + '-' + cleaned.slice(2, 6) + '-' + cleaned.slice(6, 8);
    }
    
    return formatted;
  };

  const getActiveModulesCount = () => {
    return Object.values(formData.modules).filter(Boolean).length;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal */}
        <div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <Car className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Ajouter un véhicule</h2>
                <p className="text-sm text-gray-600">Enregistrez un nouveau véhicule dans votre flotte</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Informations véhicule */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations du véhicule</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Plaque */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plaque d'immatriculation *
                  </label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={formData.plaque}
                      onChange={(e) => handleInputChange('plaque', formatPlaque(e.target.value))}
                      placeholder="DK-1234-AB"
                      maxLength="10"
                      className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.plaque ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                  </div>
                  {errors.plaque && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.plaque}
                    </p>
                  )}
                </div>

                {/* IMEI */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    IMEI du traceur *
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={formData.imei}
                      onChange={(e) => handleInputChange('imei', e.target.value.replace(/\D/g, ''))}
                      placeholder="123456789012345"
                      maxLength="15"
                      className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.imei ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                  </div>
                  {errors.imei && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.imei}
                    </p>
                  )}
                </div>

                {/* Marque */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Marque *
                  </label>
                  <input
                    type="text"
                    value={formData.marque}
                    onChange={(e) => handleInputChange('marque', e.target.value)}
                    placeholder="Toyota, Nissan, Ford..."
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.marque ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  {errors.marque && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.marque}
                    </p>
                  )}
                </div>

                {/* Modèle */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Modèle *
                  </label>
                  <input
                    type="text"
                    value={formData.modele}
                    onChange={(e) => handleInputChange('modele', e.target.value)}
                    placeholder="Hilux, Navara, Ranger..."
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.modele ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  {errors.modele && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.modele}
                    </p>
                  )}
                </div>

                {/* Année */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Année *
                  </label>
                  <input
                    type="number"
                    value={formData.annee}
                    onChange={(e) => handleInputChange('annee', parseInt(e.target.value) || new Date().getFullYear())}
                    min="1990"
                    max={new Date().getFullYear() + 1}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.annee ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  {errors.annee && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.annee}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Modules */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Modules de suivi</h3>
                <span className="text-sm text-gray-600">
                  {getActiveModulesCount()}/4 modules sélectionnés
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {moduleOptions.map((module) => {
                  const IconComponent = module.icon;
                  const isActive = formData.modules[module.key];
                  
                  return (
                    <div
                      key={module.key}
                      onClick={() => handleModuleToggle(module.key)}
                      className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        isActive 
                          ? 'border-blue-300 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start">
                        <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-100' : module.bgColor}`}>
                          <IconComponent className={`h-5 w-5 ${isActive ? 'text-blue-600' : module.color}`} />
                        </div>
                        <div className="ml-3 flex-1">
                          <div className="flex items-center">
                            <h4 className="text-sm font-medium text-gray-900">{module.label}</h4>
                            {module.recommended && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Recommandé
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mt-1">{module.description}</p>
                        </div>
                        {isActive && (
                          <div className="absolute top-2 right-2">
                            <Check className="h-5 w-5 text-blue-600" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Client info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Propriétaire</h4>
              <p className="text-sm text-gray-600">
                Ce véhicule sera associé à : <span className="font-medium">{user?.nom || 'Client connecté'}</span>
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                disabled={isSubmitting}
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Ajout en cours...
                  </>
                ) : (
                  'Ajouter le véhicule'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddVehicleModal; 