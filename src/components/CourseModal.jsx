import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Clock, 
  Package, 
  Truck, 
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Navigation,
  User,
  AlertTriangle,
  Building,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';

const CourseModal = ({ isOpen, onClose, onSubmit, driver = null, isUpdate = false, type = 'course' }) => {
  const [formData, setFormData] = useState({
    type: isUpdate ? driver?.courseActuelle?.type || 'livraison' : 'livraison',
    destination: isUpdate ? driver?.courseActuelle?.destination || '' : '',
    objet: isUpdate ? driver?.courseActuelle?.objet || '' : '',
    heureDebut: isUpdate ? (driver?.courseActuelle?.heureDebut ? new Date(driver.courseActuelle.heureDebut).toTimeString().slice(0, 5) : '') : '',
    commentaires: isUpdate ? driver?.courseActuelle?.commentaires || '' : '',
    priorite: isUpdate ? driver?.courseActuelle?.priorite || 'normale' : 'normale',
    // Champs spécifiques aux missions
    organisation: isUpdate ? driver?.courseActuelle?.organisation || '' : '',
    dureeEstimee: isUpdate ? driver?.courseActuelle?.dureeEstimee || '' : '',
    equipement: isUpdate ? driver?.courseActuelle?.equipement || '' : '',
    typeOperation: isUpdate ? driver?.courseActuelle?.typeOperation || 'cours' : 'cours'
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(false);

  const courseTypes = [
    { 
      value: 'livraison', 
      label: 'Livraison', 
      icon: Truck, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-50',
      description: 'Livrer quelque chose à destination'
    },
    { 
      value: 'recuperation', 
      label: 'Récupération', 
      icon: Package, 
      color: 'text-green-600', 
      bgColor: 'bg-green-50',
      description: 'Récupérer quelque chose et ramener'
    },
    { 
      value: 'deplacement', 
      label: 'Déplacement', 
      icon: Navigation, 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-50',
      description: 'Se rendre quelque part (réunion, visite, etc.)'
    }
  ];

  const missionTypes = [
    { 
      value: 'transport_officiel', 
      label: 'Transport Officiel', 
      icon: Navigation, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-50',
      description: 'Transport de personnalités ou délégations'
    },
    { 
      value: 'intervention', 
      label: 'Intervention', 
      icon: AlertTriangle, 
      color: 'text-red-600', 
      bgColor: 'bg-red-50',
      description: 'Intervention d\'urgence ou spécialisée'
    },
    { 
      value: 'logistique', 
      label: 'Logistique', 
      icon: Package, 
      color: 'text-green-600', 
      bgColor: 'bg-green-50',
      description: 'Transport de matériel ou équipements'
    },
    { 
      value: 'accompagnement', 
      label: 'Accompagnement', 
      icon: User, 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-50',
      description: 'Accompagnement de personnes ou suivi'
    }
  ];

  const operationTypes = type === 'mission' ? missionTypes : courseTypes;

  const priorityOptions = [
    { value: 'normale', label: 'Normale', color: 'text-gray-600' },
    { value: 'urgente', label: 'Urgente', color: 'text-red-600' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.destination.trim()) {
      newErrors.destination = 'La destination est requise';
    }
    
    if (!formData.objet.trim()) {
      newErrors.objet = `L'objet de la ${type === 'mission' ? 'mission' : 'course'} est requis`;
    }

    // Validation spécifique aux missions
    if (type === 'mission' && !formData.organisation.trim()) {
      newErrors.organisation = 'L\'organisation/client est requis pour une mission';
    }

    if (!formData.heureDebut) {
      newErrors.heureDebut = 'L\'heure de début est requise';
    } else {
      // Vérifier que l'heure n'est pas dans le passé (seulement pour nouvelles courses/missions)
      if (!isUpdate) {
        const now = new Date();
        const selectedTime = new Date();
        const [hours, minutes] = formData.heureDebut.split(':');
        selectedTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        
        if (selectedTime < now) {
          newErrors.heureDebut = 'L\'heure ne peut pas être dans le passé';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Effacer l'erreur du champ modifié
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const courseData = {
        id: isUpdate ? driver.courseActuelle.id : Date.now(),
        type: formData.type,
        destination: formData.destination,
        objet: formData.objet,
        heureDebut: new Date().toISOString().split('T')[0] + 'T' + formData.heureDebut,
        commentaires: formData.commentaires,
        priorite: formData.priorite,
        statut: isUpdate ? driver.courseActuelle.statut : 'en_cours',
        createdAt: isUpdate ? driver.courseActuelle.createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        // Champs spécifiques aux missions
        ...(type === 'mission' && {
          organisation: formData.organisation,
          dureeEstimee: formData.dureeEstimee,
          equipement: formData.equipement,
          isMission: true
        })
      };
      
      // Simulation d'ajout/mise à jour
      await new Promise(resolve => setTimeout(resolve, 800));
      
      onSubmit(courseData, isUpdate);
      
      // Reset form si ce n'est pas une mise à jour
      if (!isUpdate) {
        setFormData({
          type: type === 'mission' ? 'transport_officiel' : 'livraison',
          destination: '',
          objet: '',
          heureDebut: '',
          commentaires: '',
          priorite: 'normale',
          // Champs spécifiques aux missions
          organisation: '',
          dureeEstimee: '',
          equipement: '',
          typeOperation: 'cours'
        });
      }
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Erreur lors de la course:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTypeIcon = (type) => {
    const courseType = courseTypes.find(t => t.value === type);
    return courseType ? courseType.icon : Package;
  };

  const getEstimatedEndTime = () => {
    if (formData.heureDebut) {
      const startTime = new Date();
      const [hours, minutes] = formData.heureDebut.split(':');
      startTime.setHours(parseInt(hours), parseInt(minutes));
      
      let duration;
      if (type === 'mission') {
        // Estimation pour missions: plus longues généralement
        switch (formData.type) {
          case 'transport_officiel': duration = 3; break;
          case 'intervention': duration = 4; break;
          case 'logistique': duration = 2; break;
          case 'accompagnement': duration = 6; break;
          default: duration = 3;
        }
      } else {
        // Estimation pour courses: plus courtes
        duration = formData.type === 'deplacement' ? 2 : 1;
      }
      
      const endTime = new Date(startTime.getTime() + duration * 60 * 60 * 1000);
      return endTime.toTimeString().slice(0, 5);
    }
    return null;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        
        <div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                {React.createElement(getTypeIcon(formData.type), { className: "h-5 w-5 text-blue-600" })}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {isUpdate 
                    ? `Modifier la ${type === 'mission' ? 'mission' : 'course'}` 
                    : `Affecter une ${type === 'mission' ? 'mission' : 'course'}`}
                </h2>
                <p className="text-sm text-gray-600">
                  {isUpdate 
                    ? `Modifier la ${type === 'mission' ? 'mission' : 'course'} de ${driver?.prenom} ${driver?.nom}` 
                    : `Nouvelle ${type === 'mission' ? 'mission' : 'course'} pour ${driver?.prenom} ${driver?.nom}`}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Type de course */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Type de {type === 'mission' ? 'mission' : 'course'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {operationTypes.map((opType) => {
                  const IconComponent = opType.icon;
                  const isSelected = formData.type === opType.value;
                  
                  return (
                    <button
                      key={opType.value}
                      type="button"
                      onClick={() => handleInputChange('type', opType.value)}
                      className={`p-4 border-2 rounded-lg text-left transition-all ${
                        isSelected 
                          ? `border-blue-500 ${opType.bgColor}` 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        <IconComponent className={`h-5 w-5 mr-2 ${isSelected ? opType.color : 'text-gray-400'}`} />
                        <span className={`font-medium ${isSelected ? opType.color : 'text-gray-700'}`}>
                          {opType.label}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">{opType.description}</p>
                      {isSelected && (
                        <CheckCircle className="h-4 w-4 text-blue-600 mt-2" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => handleInputChange('destination', e.target.value)}
                  placeholder="Ex: Pharmacie Centrale, Bureau Ministre, Marché Sandaga..."
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.destination ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.destination && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.destination}
                </p>
              )}
            </div>

            {/* Objet de la course */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Objet de la {type === 'mission' ? 'mission' : 'course'} *
              </label>
              <div className="relative">
                <Package className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <textarea
                  value={formData.objet}
                  onChange={(e) => handleInputChange('objet', e.target.value)}
                  placeholder={
                    type === 'mission' 
                      ? 'Ex: Transport délégation ministérielle, Intervention technique urgente...'
                      : formData.type === 'livraison' ? 'Ex: Livrer médicaments, documents officiels...' :
                        formData.type === 'recuperation' ? 'Ex: Récupérer matériel, courrier...' :
                        'Ex: Réunion avec partenaires, visite terrain...'
                  }
                  rows={2}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.objet ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.objet && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.objet}
                </p>
              )}
            </div>

            {/* Champs spécifiques aux missions */}
            {type === 'mission' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Organisation/Client *
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={formData.organisation}
                      onChange={(e) => handleInputChange('organisation', e.target.value)}
                      placeholder="Ex: Ministère de la Santé, ONG Médecins Sans Frontières..."
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.organisation ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                  </div>
                  {errors.organisation && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.organisation}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Durée estimée
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={formData.dureeEstimee}
                      onChange={(e) => handleInputChange('dureeEstimee', e.target.value)}
                      placeholder="Ex: 2 heures, Demi-journée, Journée complète..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Équipement nécessaire
                  </label>
                  <div className="relative">
                    <Package className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <textarea
                      value={formData.equipement}
                      onChange={(e) => handleInputChange('equipement', e.target.value)}
                      placeholder="Ex: Matériel médical, équipement de sécurité, documents officiels..."
                      rows={2}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Heure et priorité */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Heure de début *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="time"
                    value={formData.heureDebut}
                    onChange={(e) => handleInputChange('heureDebut', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.heureDebut ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.heureDebut && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.heureDebut}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priorité
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setPriorityDropdownOpen(!priorityDropdownOpen)}
                    className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <span className={formData.priorite === 'urgente' ? 'text-red-600' : 'text-gray-700'}>
                      {priorityOptions.find(p => p.value === formData.priorite)?.label || 'Sélectionner'}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${priorityDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {priorityDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setPriorityDropdownOpen(false)}
                      ></div>
                      <div className="absolute z-20 mt-2 w-full origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
                        <div className="py-1">
                          {priorityOptions.map((priority) => (
                            <button
                              key={priority.value}
                              type="button"
                              onClick={() => {
                                handleInputChange('priorite', priority.value);
                                setPriorityDropdownOpen(false);
                              }}
                              className={`group flex w-full items-center px-4 py-2 text-sm transition-colors duration-150 ${
                                formData.priorite === priority.value
                                  ? 'bg-blue-50 text-blue-900 font-medium'
                                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                              }`}
                            >
                              <span className={`mr-3 text-sm ${
                                formData.priorite === priority.value ? 'text-blue-600' : 
                                priority.value === 'urgente' ? 'text-red-500' : 'text-gray-400 group-hover:text-gray-600'
                              }`}>
                                {priority.label}
                              </span>
                              {formData.priorite === priority.value && (
                                <CheckCircle2 className="ml-auto h-4 w-4 text-blue-600" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Estimation de fin */}
            {getEstimatedEndTime() && (
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-blue-900">
                    Fin estimée : {getEstimatedEndTime()}
                  </span>
                  <ArrowRight className="h-4 w-4 text-blue-600 mx-2" />
                  <span className="text-sm text-blue-700">
                    Durée : {(() => {
                      if (type === 'mission') {
                        switch (formData.type) {
                          case 'transport_officiel': return '3h';
                          case 'intervention': return '4h';
                          case 'logistique': return '2h';
                          case 'accompagnement': return '6h';
                          default: return '3h';
                        }
                      } else {
                        return formData.type === 'deplacement' ? '2h' : '1h';
                      }
                    })()} (estimation)
                  </span>
                </div>
              </div>
            )}

            {/* Commentaires */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Commentaires/Instructions
              </label>
              <textarea
                value={formData.commentaires}
                onChange={(e) => handleInputChange('commentaires', e.target.value)}
                placeholder="Instructions spéciales, contact à joindre, etc..."
                rows={2}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {isUpdate ? 'Modification...' : 'Affectation...'}
                  </>
                ) : (
                  isUpdate 
                    ? `Modifier la ${type === 'mission' ? 'mission' : 'course'}` 
                    : `Affecter la ${type === 'mission' ? 'mission' : 'course'}`
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CourseModal; 