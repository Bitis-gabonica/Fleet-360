import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar, 
  Wrench, 
  Clock, 
  DollarSign, 
  AlertTriangle,
  Car,
  User,
  FileText,
  ChevronDown,
  CheckCircle2,
  Star
} from 'lucide-react';
import { techniciens, mockVehiclesList } from '../utils/mockData';

const AddMaintenanceModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    vehicule: '',
    type: 'preventive',
    intervention: '',
    priorite: 'normale',
    datePrevue: '',
    technicien: '',
    coutEstime: '',
    dureeEstimee: '',
    commentaires: '',
    kilometrage: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
  const [technicienDropdownOpen, setTechnicienDropdownOpen] = useState(false);
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const [prioriteDropdownOpen, setPrioriteDropdownOpen] = useState(false);
  const [interventionDropdownOpen, setInterventionDropdownOpen] = useState(false);
  const [dureeDropdownOpen, setDureeDropdownOpen] = useState(false);

  const typeOptions = [
    { value: 'preventive', label: 'Maintenance Préventive', color: 'text-green-600' },
    { value: 'curative', label: 'Maintenance Curative', color: 'text-orange-600' }
  ];

  const prioriteOptions = [
    { value: 'normale', label: 'Normale', color: 'text-gray-600' },
    { value: 'urgente', label: 'Urgente', color: 'text-red-600' }
  ];

  const dureeOptions = [
    { value: '1h', label: '1 heure', icon: Clock },
    { value: '2h', label: '2 heures', icon: Clock },
    { value: '3h', label: '3 heures', icon: Clock },
    { value: '4h', label: '4 heures', icon: Clock },
    { value: '1j', label: '1 jour', icon: Calendar },
    { value: '2j', label: '2 jours', icon: Calendar },
    { value: '3j', label: '3 jours', icon: Calendar }
  ];

  const interventionsByType = {
    preventive: [
      'Vidange moteur + filtres',
      'Révision complète',
      'Contrôle pneumatiques',
      'Vérification freins',
      'Entretien climatisation',
      'Contrôle suspension',
      'Révision transmission',
      'Contrôle électrique'
    ],
    curative: [
      'Réparation moteur',
      'Réparation freins',
      'Réparation suspension',
      'Réparation climatisation',
      'Réparation électrique',
      'Réparation carrosserie',
      'Changement pneus',
      'Autre réparation'
    ]
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.vehicule) newErrors.vehicule = 'Veuillez sélectionner un véhicule';
    if (!formData.intervention) newErrors.intervention = 'Veuillez spécifier l\'intervention';
    if (!formData.datePrevue) newErrors.datePrevue = 'Veuillez définir une date';
    if (!formData.technicien) newErrors.technicien = 'Veuillez assigner un technicien';
    if (!formData.coutEstime || formData.coutEstime <= 0) newErrors.coutEstime = 'Veuillez estimer le coût';
    if (!formData.dureeEstimee) newErrors.dureeEstimee = 'Veuillez estimer la durée';
    if (!formData.kilometrage || formData.kilometrage <= 0) newErrors.kilometrage = 'Veuillez indiquer le kilométrage';

    // Validation de date (ne peut pas être dans le passé)
    if (formData.datePrevue) {
      const selectedDate = new Date(formData.datePrevue);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.datePrevue = 'La date ne peut pas être dans le passé';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const newMaintenance = {
        id: Date.now(), // Temporary ID
        ...formData,
        statut: 'planifiee',
        cout: parseInt(formData.coutEstime),
        kilometrage: parseInt(formData.kilometrage)
      };
      
      await onSubmit(newMaintenance);
      
      // Reset form
      setFormData({
        vehicule: '',
        type: 'preventive',
        intervention: '',
        priorite: 'normale',
        datePrevue: '',
        technicien: '',
        coutEstime: '',
        dureeEstimee: '',
        commentaires: '',
        kilometrage: ''
      });
      setErrors({});
      onClose();
      
    } catch (error) {
      console.error('Erreur lors de la programmation:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getSelectedVehicle = () => {
    return mockVehiclesList.find(v => v.plaque === formData.vehicule);
  };

  const getSelectedTechnicien = () => {
    return techniciens.find(t => t.id === parseInt(formData.technicien));
  };

  // Fermer les dropdowns quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.relative')) {
        setVehicleDropdownOpen(false);
        setTechnicienDropdownOpen(false);
        setTypeDropdownOpen(false);
        setPrioriteDropdownOpen(false);
        setInterventionDropdownOpen(false);
        setDureeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        
        <div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Wrench className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Programmer une Maintenance</h2>
                  <p className="text-sm text-gray-600">Planifier une intervention sur un véhicule</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sélection du véhicule */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Car className="h-4 w-4 inline mr-1" />
                  Véhicule *
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setVehicleDropdownOpen(!vehicleDropdownOpen)}
                    className={`w-full px-3 py-2 border rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 ${
                      errors.vehicule ? 'border-red-300' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={formData.vehicule ? 'text-gray-900' : 'text-gray-500'}>
                        {formData.vehicule || 'Sélectionner un véhicule'}
                      </span>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${vehicleDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  
                  {vehicleDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setVehicleDropdownOpen(false)}></div>
                      <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl max-h-48 overflow-y-auto transform transition-all duration-200 ease-out">
                        {mockVehiclesList.map((vehicle) => (
                          <button
                            key={vehicle.id}
                            type="button"
                            onClick={() => {
                              handleInputChange('vehicule', vehicle.plaque);
                              setVehicleDropdownOpen(false);
                            }}
                            className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-150 ${
                              formData.vehicule === vehicle.plaque ? 'bg-blue-50 text-blue-900' : 'text-gray-700'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                                  <Car className="h-4 w-4 text-blue-600" />
                                </div>
                                <div>
                                  <div className="font-medium">{vehicle.plaque}</div>
                                  <div className="text-sm text-gray-500">{vehicle.marque} {vehicle.modele}</div>
                                  <div className="flex items-center text-xs">
                                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                                      vehicle.statut === 'actif' ? 'bg-green-100 text-green-800' :
                                      vehicle.statut === 'inactif' ? 'bg-gray-100 text-gray-800' :
                                      vehicle.statut === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                      'bg-red-100 text-red-800'
                                    }`}>
                                      {vehicle.statut}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              {formData.vehicule === vehicle.plaque && (
                                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                {errors.vehicule && <p className="text-red-500 text-sm mt-1">{errors.vehicule}</p>}
              </div>

              {/* Type de maintenance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Wrench className="h-4 w-4 inline mr-1" />
                  Type de maintenance *
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setTypeDropdownOpen(!typeDropdownOpen)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900">
                        {typeOptions.find(t => t.value === formData.type)?.label}
                      </span>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${typeDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  
                  {typeDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setTypeDropdownOpen(false)}></div>
                      <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl transform transition-all duration-200 ease-out">
                        {typeOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                              handleInputChange('type', option.value);
                              setTypeDropdownOpen(false);
                            }}
                            className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between ${
                              formData.type === option.value ? 'bg-blue-50 text-blue-900' : 'text-gray-700'
                            }`}
                          >
                            <span className={option.color}>{option.label}</span>
                            {formData.type === option.value && (
                              <CheckCircle2 className="h-4 w-4 text-blue-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Intervention */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="h-4 w-4 inline mr-1" />
                Intervention *
              </label>
              <div className="space-y-2">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setInterventionDropdownOpen(!interventionDropdownOpen)}
                    className={`w-full px-3 py-2 border rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 ${
                      errors.intervention ? 'border-red-300' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={formData.intervention ? 'text-gray-900' : 'text-gray-500'}>
                        {formData.intervention || 'Sélectionner une intervention'}
                      </span>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${interventionDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  
                  {interventionDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setInterventionDropdownOpen(false)}></div>
                                             <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto transform transition-all duration-200 ease-out">
                        <div className="py-1">
                          {interventionsByType[formData.type]?.map((intervention) => (
                            <button
                              key={intervention}
                              type="button"
                              onClick={() => {
                                handleInputChange('intervention', intervention);
                                setInterventionDropdownOpen(false);
                              }}
                              className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between ${
                                formData.intervention === intervention ? 'bg-blue-50 text-blue-900' : 'text-gray-700'
                              }`}
                            >
                              <div className="flex items-center">
                                <Wrench className="h-4 w-4 text-gray-400 mr-3" />
                                <span>{intervention}</span>
                              </div>
                              {formData.intervention === intervention && (
                                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {formData.intervention === 'Autre réparation' && (
                  <input
                    type="text"
                    placeholder="Préciser l'intervention..."
                    value={formData.customIntervention || ''}
                    onChange={(e) => handleInputChange('customIntervention', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                )}
              </div>
              {errors.intervention && <p className="text-red-500 text-sm mt-1">{errors.intervention}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date prévue */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Date prévue *
                </label>
                <input
                  type="date"
                  value={formData.datePrevue}
                  onChange={(e) => handleInputChange('datePrevue', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.datePrevue ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.datePrevue && <p className="text-red-500 text-sm mt-1">{errors.datePrevue}</p>}
              </div>

              {/* Priorité */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <AlertTriangle className="h-4 w-4 inline mr-1" />
                  Priorité *
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setPrioriteDropdownOpen(!prioriteDropdownOpen)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900">
                        {prioriteOptions.find(p => p.value === formData.priorite)?.label}
                      </span>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${prioriteDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  
                  {prioriteDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setPrioriteDropdownOpen(false)}></div>
                      <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl transform transition-all duration-200 ease-out">
                        {prioriteOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                              handleInputChange('priorite', option.value);
                              setPrioriteDropdownOpen(false);
                            }}
                            className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between ${
                              formData.priorite === option.value ? 'bg-blue-50 text-blue-900' : 'text-gray-700'
                            }`}
                          >
                            <span className={option.color}>{option.label}</span>
                            {formData.priorite === option.value && (
                              <CheckCircle2 className="h-4 w-4 text-blue-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Technicien */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-1" />
                Technicien assigné *
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setTechnicienDropdownOpen(!technicienDropdownOpen)}
                                      className={`w-full px-3 py-2 border rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 ${
                      errors.technicien ? 'border-red-300' : 'border-gray-300'
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={formData.technicien ? 'text-gray-900' : 'text-gray-500'}>
                      {getSelectedTechnicien() ? `${getSelectedTechnicien().prenom} ${getSelectedTechnicien().nom}` : 'Sélectionner un technicien'}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${technicienDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                
                {technicienDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setTechnicienDropdownOpen(false)}></div>
                    <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl max-h-48 overflow-y-auto transform transition-all duration-200 ease-out">
                      {techniciens.filter(t => t.statut === 'disponible').map((technicien) => (
                        <button
                          key={technicien.id}
                          type="button"
                          onClick={() => {
                            handleInputChange('technicien', technicien.id.toString());
                            setTechnicienDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-150 ${
                            formData.technicien === technicien.id.toString() ? 'bg-blue-50 text-blue-900' : 'text-gray-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 text-blue-600" />
                              </div>
                              <div>
                                <div className="font-medium">{technicien.prenom} {technicien.nom}</div>
                                <div className="text-sm text-gray-500">{technicien.specialite}</div>
                                <div className="flex items-center text-xs text-gray-400">
                                  <Star className="h-3 w-3 text-yellow-500 mr-1" />
                                  <span>{technicien.note}</span>
                                  <span className="mx-1">•</span>
                                  <span>{technicien.interventions} interventions</span>
                                </div>
                              </div>
                            </div>
                            {formData.technicien === technicien.id.toString() && (
                              <CheckCircle2 className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              {errors.technicien && <p className="text-red-500 text-sm mt-1">{errors.technicien}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Coût estimé */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="h-4 w-4 inline mr-1" />
                  Coût estimé (XOF) *
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.coutEstime}
                  onChange={(e) => handleInputChange('coutEstime', e.target.value)}
                  placeholder="Ex: 75000"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.coutEstime ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.coutEstime && <p className="text-red-500 text-sm mt-1">{errors.coutEstime}</p>}
              </div>

              {/* Durée estimée */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="h-4 w-4 inline mr-1" />
                  Durée estimée *
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setDureeDropdownOpen(!dureeDropdownOpen)}
                    className={`w-full px-3 py-2 border rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 ${
                      errors.dureeEstimee ? 'border-red-300' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={formData.dureeEstimee ? 'text-gray-900' : 'text-gray-500'}>
                        {dureeOptions.find(d => d.value === formData.dureeEstimee)?.label || 'Sélectionner la durée'}
                      </span>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${dureeDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  
                  {dureeDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setDureeDropdownOpen(false)}></div>
                      <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl transform transition-all duration-200 ease-out">
                        <div className="py-1">
                          {dureeOptions.map((option) => {
                            const IconComponent = option.icon;
                            return (
                              <button
                                key={option.value}
                                type="button"
                                onClick={() => {
                                  handleInputChange('dureeEstimee', option.value);
                                  setDureeDropdownOpen(false);
                                }}
                                className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between ${
                                  formData.dureeEstimee === option.value ? 'bg-blue-50 text-blue-900' : 'text-gray-700'
                                }`}
                              >
                                <div className="flex items-center">
                                  <IconComponent className="h-4 w-4 text-gray-400 mr-3" />
                                  <span>{option.label}</span>
                                </div>
                                {formData.dureeEstimee === option.value && (
                                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {errors.dureeEstimee && <p className="text-red-500 text-sm mt-1">{errors.dureeEstimee}</p>}
              </div>

              {/* Kilométrage */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Car className="h-4 w-4 inline mr-1" />
                  Kilométrage actuel *
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.kilometrage}
                  onChange={(e) => handleInputChange('kilometrage', e.target.value)}
                  placeholder="Ex: 15000"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.kilometrage ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.kilometrage && <p className="text-red-500 text-sm mt-1">{errors.kilometrage}</p>}
              </div>
            </div>

            {/* Commentaires */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="h-4 w-4 inline mr-1" />
                Commentaires / Notes
              </label>
              <textarea
                rows={3}
                value={formData.commentaires}
                onChange={(e) => handleInputChange('commentaires', e.target.value)}
                placeholder="Précisions sur l'intervention, pièces nécessaires, observations..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Boutons d'action */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Programmation...' : 'Programmer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMaintenanceModal; 