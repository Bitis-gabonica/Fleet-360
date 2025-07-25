import React, { useState } from 'react';
import { 
  X, 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  Car, 
  FileText, 
  Award, 
  Camera,
  Upload,
  AlertCircle,
  CheckCircle,
  MapPin,
  Shield
} from 'lucide-react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';

const AddDriverModal = ({ isOpen, onClose, onSubmit, vehicles = [] }) => {
  const { user } = useClerkAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Informations personnelles
    prenom: '',
    nom: '',
    telephone: '',
    email: '',
    dateNaissance: '',
    adresse: '',
    photo: null,
    
    // Informations professionnelles
    dateEmbauche: new Date().toISOString().split('T')[0],
    statut: 'actif',
    vehiculeAssocie: '',
    
    // Permis de conduire
    permis: {
      numero: '',
      categories: [],
      dateExpiration: '',
      dateDelivrance: ''
    },
    
    // Certifications
    certifications: [],
    
    // Documents
    documents: []
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const permisCategories = [
    { code: 'A', label: 'Moto', description: 'Motocycles' },
    { code: 'B', label: 'Voiture', description: 'Véhicules légers' },
    { code: 'C', label: 'Camion', description: 'Véhicules lourds' },
    { code: 'D', label: 'Bus', description: 'Transport de personnes' },
    { code: 'E', label: 'Remorque', description: 'Avec remorque' }
  ];
  
  const certificationTypes = [
    { code: 'FIMO', label: 'FIMO', description: 'Formation Initiale Minimale Obligatoire' },
    { code: 'FCO', label: 'FCO', description: 'Formation Continue Obligatoire' },
    { code: 'ADR', label: 'ADR', description: 'Transport matières dangereuses' },
    { code: 'CACES', label: 'CACES', description: 'Certificat d\'aptitude à conduire' }
  ];
  
  const steps = [
    { id: 1, title: 'Informations personnelles', icon: User },
    { id: 2, title: 'Permis & Certifications', icon: Award },
    { id: 3, title: 'Affectation véhicule', icon: Car }
  ];

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.prenom.trim()) newErrors.prenom = 'Le prénom est requis';
      if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis';
      if (!formData.telephone.trim()) newErrors.telephone = 'Le téléphone est requis';
      if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
      if (!formData.dateNaissance) newErrors.dateNaissance = 'La date de naissance est requise';
      if (!formData.adresse.trim()) newErrors.adresse = 'L\'adresse est requise';
      
      // Validation email
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Format email invalide';
      }
      
      // Validation téléphone
      if (formData.telephone && !/^\+?[0-9\s-]{8,}$/.test(formData.telephone)) {
        newErrors.telephone = 'Format téléphone invalide';
      }
      
      // Validation âge
      if (formData.dateNaissance) {
        const age = new Date().getFullYear() - new Date(formData.dateNaissance).getFullYear();
        if (age < 18) newErrors.dateNaissance = 'Le chauffeur doit être majeur';
        if (age > 70) newErrors.dateNaissance = 'Âge maximum autorisé: 70 ans';
      }
    }
    
    if (step === 2) {
      if (!formData.permis.numero.trim()) newErrors.permisNumero = 'Le numéro de permis est requis';
      if (!formData.permis.dateExpiration) newErrors.permisExpiration = 'La date d\'expiration est requise';
      if (formData.permis.categories.length === 0) newErrors.permisCategories = 'Au moins une catégorie est requise';
      
      // Validation date expiration
      if (formData.permis.dateExpiration) {
        const expDate = new Date(formData.permis.dateExpiration);
        const today = new Date();
        if (expDate <= today) newErrors.permisExpiration = 'Le permis ne doit pas être expiré';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
    
    // Clear error for this field
    const errorKey = field.includes('.') ? field.replace('.', '') : field;
    if (errors[errorKey]) {
      setErrors(prev => ({
        ...prev,
        [errorKey]: ''
      }));
    }
  };

  const handlePermisCategory = (category) => {
    const categories = formData.permis.categories.includes(category)
      ? formData.permis.categories.filter(c => c !== category)
      : [...formData.permis.categories, category];
    
    handleInputChange('permis.categories', categories);
  };

  const addCertification = () => {
    const newCert = {
      id: Date.now(),
      nom: '',
      dateExpiration: '',
      valide: true
    };
    
    setFormData(prev => ({
      ...prev,
      certifications: [...prev.certifications, newCert]
    }));
  };

  const updateCertification = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications.map(cert => 
        cert.id === id ? { ...cert, [field]: value } : cert
      )
    }));
  };

  const removeCertification = (id) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(cert => cert.id !== id)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulation d'ajout - remplacer par appel API
      const newDriver = {
        id: Date.now(),
        ...formData,
        dateCreation: new Date().toISOString(),
        performance: {
          note: 0,
          nombreCourses: 0,
          consommationMoyenne: 0,
          infractions: 0,
          ecoConduite: 0,
          heuresTravail: 0,
          ponctualite: 0
        },
        derniereCourse: null,
        dernierePosition: null
      };
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onSubmit(newDriver);
      
      // Reset form
      setFormData({
        prenom: '',
        nom: '',
        telephone: '',
        email: '',
        dateNaissance: '',
        adresse: '',
        photo: null,
        dateEmbauche: new Date().toISOString().split('T')[0],
        statut: 'disponible',
        vehiculeAssocie: '',
        permis: {
          numero: '',
          categories: [],
          dateExpiration: '',
          dateDelivrance: ''
        },
        certifications: [],
        documents: []
      });
      setCurrentStep(1);
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Erreur lors de l\'ajout du chauffeur:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          photo: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        
        <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Ajouter un chauffeur</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">Enregistrez un nouveau chauffeur dans votre flotte</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          {/* Steps */}
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                
                return (
                  <div key={step.id} className="flex items-center">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                      isCompleted ? 'bg-green-500' : isActive ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="h-4 w-4 text-white" />
                      ) : (
                        <StepIcon className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <div className="ml-2">
                      <p className={`text-sm font-medium ${
                        isActive ? 'text-blue-600 dark:text-blue-400' : isCompleted ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {step.title}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-4 ${
                        isCompleted ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Informations personnelles</h3>
                  
                  {/* Photo */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Photo de profil
                    </label>
                    <div className="flex items-center space-x-4">
                      <div className="h-16 w-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center overflow-hidden">
                        {formData.photo ? (
                          <img src={formData.photo} alt="Profile" className="h-16 w-16 object-cover" />
                        ) : (
                          <User className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                        )}
                      </div>
                      <label className="cursor-pointer flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600">
                        <Camera className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Choisir une photo</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Prénom */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        value={formData.prenom}
                        onChange={(e) => handleInputChange('prenom', e.target.value)}
                        placeholder="Prénom du chauffeur"
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                          errors.prenom ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                      {errors.prenom && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.prenom}
                        </p>
                      )}
                    </div>

                    {/* Nom */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        value={formData.nom}
                        onChange={(e) => handleInputChange('nom', e.target.value)}
                        placeholder="Nom du chauffeur"
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                          errors.nom ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                      {errors.nom && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.nom}
                        </p>
                      )}
                    </div>

                    {/* Téléphone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Téléphone *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                        <input
                          type="tel"
                          value={formData.telephone}
                          onChange={(e) => handleInputChange('telephone', e.target.value)}
                          placeholder="+221 77 123 45 67"
                          className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                            errors.telephone ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                      </div>
                      {errors.telephone && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.telephone}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="email@exemple.com"
                          className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                            errors.email ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Date de naissance */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date de naissance *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                        <input
                          type="date"
                          value={formData.dateNaissance}
                          onChange={(e) => handleInputChange('dateNaissance', e.target.value)}
                          className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                            errors.dateNaissance ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                      </div>
                      {errors.dateNaissance && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.dateNaissance}
                        </p>
                      )}
                    </div>

                    {/* Date d'embauche */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date d'embauche *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                        <input
                          type="date"
                          value={formData.dateEmbauche}
                          onChange={(e) => handleInputChange('dateEmbauche', e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Adresse */}
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Adresse *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                        <input
                          type="text"
                          value={formData.adresse}
                          onChange={(e) => handleInputChange('adresse', e.target.value)}
                          placeholder="Adresse complète"
                          className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                            errors.adresse ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                      </div>
                      {errors.adresse && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.adresse}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: License & Certifications */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Permis de conduire</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Numéro de permis *
                      </label>
                      <input
                        type="text"
                        value={formData.permis.numero}
                        onChange={(e) => handleInputChange('permis.numero', e.target.value)}
                        placeholder="SN123456789"
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
                          errors.permisNumero ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                      {errors.permisNumero && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.permisNumero}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date d'expiration *
                      </label>
                      <input
                        type="date"
                        value={formData.permis.dateExpiration}
                        onChange={(e) => handleInputChange('permis.dateExpiration', e.target.value)}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                          errors.permisExpiration ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                      {errors.permisExpiration && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.permisExpiration}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Catégories de permis *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {permisCategories.map((category) => (
                        <div
                          key={category.code}
                          onClick={() => handlePermisCategory(category.code)}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            formData.permis.categories.includes(category.code)
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400'
                              : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{category.code} - {category.label}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                            </div>
                            {formData.permis.categories.includes(category.code) && (
                              <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    {errors.permisCategories && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.permisCategories}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Certifications</h3>
                    <button
                      type="button"
                      onClick={addCertification}
                      className="flex items-center space-x-2 px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
                    >
                      <Award className="h-4 w-4" />
                      <span>Ajouter</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {formData.certifications.map((cert) => (
                      <div key={cert.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <select
                          value={cert.nom}
                          onChange={(e) => updateCertification(cert.id, 'nom', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        >
                          <option value="">Choisir une certification</option>
                          {certificationTypes.map((type) => (
                            <option key={type.code} value={type.code}>
                              {type.label} - {type.description}
                            </option>
                          ))}
                        </select>
                        <input
                          type="date"
                          value={cert.dateExpiration}
                          onChange={(e) => updateCertification(cert.id, 'dateExpiration', e.target.value)}
                          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => removeCertification(cert.id)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-lg"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Vehicle Assignment */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Affectation véhicule</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Véhicule à assigner
                    </label>
                    <select
                                              value={formData.vehiculeAssocie}
                        onChange={(e) => handleInputChange('vehiculeAssocie', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">Aucun véhicule (assigner plus tard)</option>
                      {vehicles.map((vehicle) => (
                        <option key={vehicle.id} value={vehicle.plaque}>
                          {vehicle.plaque} - {vehicle.modele}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">Résumé du chauffeur</h4>
                    <div className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                      <p><strong>Nom:</strong> {formData.prenom} {formData.nom}</p>
                      <p><strong>Téléphone:</strong> {formData.telephone}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                      <p><strong>Permis:</strong> {formData.permis.categories.join(', ')}</p>
                      <p><strong>Véhicule:</strong> {formData.vehiculeAssocie || 'Aucun'}</p>
                      <p><strong>Certifications:</strong> {formData.certifications.length}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-3">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    Précédent
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  Annuler
                </button>
              </div>
              
              <div>
                {currentStep < steps.length ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700"
                  >
                    Suivant
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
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
                      'Ajouter le chauffeur'
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddDriverModal; 