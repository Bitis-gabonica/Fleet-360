import React, { useState } from 'react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import { 
  Car, 
  Wifi, 
  User, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  QrCode,
  Smartphone,
  Settings,
  MapPin
} from 'lucide-react';

const OnboardingWizard = ({ isOpen, onClose, onComplete }) => {
  const { user, isClientC, isClientBusiness } = useClerkAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState({
    vehicles: [],
    devices: [],
    drivers: [],
    sensors: []
  });

  const steps = [
    {
      id: 1,
      title: 'Ajoutez votre véhicule',
      description: 'Commencez par ajouter votre premier véhicule à la flotte',
      icon: Car,
      component: <VehicleStep data={onboardingData} setData={setOnboardingData} />
    },
    {
      id: 2,
      title: 'Appairez votre GPS',
      description: 'Connectez votre dispositif GPS pour le suivi en temps réel',
      icon: Wifi,
      component: <DevicePairingStep data={onboardingData} setData={setOnboardingData} />
    },
    {
      id: 3,
      title: 'Ajoutez des capteurs (optionnel)',
      description: 'Surveillez la pression des pneus, le carburant et plus encore',
      icon: Settings,
      component: <SensorStep data={onboardingData} setData={setOnboardingData} />
    },
    {
      id: 4,
      title: 'Ajoutez un chauffeur (optionnel)',
      description: 'Associez un chauffeur à votre véhicule',
      icon: User,
      component: <DriverStep data={onboardingData} setData={setOnboardingData} />
    },
    {
      id: 5,
      title: 'Configuration terminée !',
      description: 'Votre flotte est prête à être surveillée',
      icon: CheckCircle,
      component: <CompletionStep data={onboardingData} />
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(onboardingData);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const currentStepData = steps[currentStep - 1];
  const isLastStep = currentStep === steps.length;
  const canSkip = currentStep === 3 || currentStep === 4; // Capteurs et chauffeurs sont optionnels

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 text-white p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Configuration de votre flotte</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>
          
          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex items-center space-x-2">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStep > step.id ? 'bg-green-500' : 
                    currentStep === step.id ? 'bg-white text-indigo-600' : 
                    'bg-gray-300 text-gray-600'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-1 ${
                      currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {currentStepData.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {currentStepData.description}
            </p>
          </div>

          <div className="min-h-[400px]">
            {currentStepData.component}
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
                currentStep === 1
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Précédent</span>
            </button>

            <div className="flex space-x-3">
              {canSkip && (
                <button
                  onClick={handleSkip}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  Passer
                </button>
              )}
              
              <button
                onClick={handleNext}
                className="flex items-center space-x-2 px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                <span>{isLastStep ? 'Terminer' : 'Suivant'}</span>
                {!isLastStep && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant pour l'ajout de véhicule
const VehicleStep = ({ data, setData }) => {
  const [formData, setFormData] = useState({
    registrationNumber: '',
    brand: '',
    model: '',
    year: '',
    fuelType: 'diesel'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newVehicle = {
      id: Date.now(),
      ...formData,
      status: 'En attente d\'appairage',
      lastSeen: null
    };
    
    setData({
      ...data,
      vehicles: [...data.vehicles, newVehicle]
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
          Informations du véhicule
        </h4>
        <p className="text-blue-700 dark:text-blue-300 text-sm">
          Ajoutez les informations de base de votre véhicule. Vous pourrez ensuite appairer un dispositif GPS.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Numéro d'immatriculation *
            </label>
            <input
              type="text"
              required
              value={formData.registrationNumber}
              onChange={(e) => setFormData({...formData, registrationNumber: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="AB-123-CD"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Marque *
            </label>
            <input
              type="text"
              required
              value={formData.brand}
              onChange={(e) => setFormData({...formData, brand: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Renault"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Modèle *
            </label>
            <input
              type="text"
              required
              value={formData.model}
              onChange={(e) => setFormData({...formData, model: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Clio"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Année
            </label>
            <input
              type="number"
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="2020"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Type de carburant
          </label>
          <select
            value={formData.fuelType}
            onChange={(e) => setFormData({...formData, fuelType: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="diesel">Diesel</option>
            <option value="essence">Essence</option>
            <option value="hybride">Hybride</option>
            <option value="electrique">Électrique</option>
          </select>
        </div>
        
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
        >
          Ajouter le véhicule
        </button>
      </form>

      {data.vehicles.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
            Véhicules ajoutés
          </h4>
          <div className="space-y-2">
            {data.vehicles.map((vehicle) => (
              <div key={vehicle.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium">{vehicle.registrationNumber}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {vehicle.brand} {vehicle.model}
                  </p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                  {vehicle.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Composant pour l'appairage des dispositifs
const DevicePairingStep = ({ data, setData }) => {
  const [pairingMethod, setPairingMethod] = useState('qr');
  const [imei, setImei] = useState('');

  const handlePairing = () => {
    const newDevice = {
      id: Date.now(),
      imei: imei || `IMEI-${Date.now()}`,
      type: 'GPS',
      status: 'En attente de connexion',
      vehicleId: data.vehicles[0]?.id
    };
    
    setData({
      ...data,
      devices: [...data.devices, newDevice]
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
          Appairage GPS
        </h4>
        <p className="text-green-700 dark:text-green-300 text-sm">
          Connectez votre dispositif GPS pour activer le suivi en temps réel de vos véhicules.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h5 className="font-medium text-gray-900 dark:text-gray-100">
            Méthode d'appairage
          </h5>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
              <input
                type="radio"
                name="pairingMethod"
                value="qr"
                checked={pairingMethod === 'qr'}
                onChange={(e) => setPairingMethod(e.target.value)}
                className="text-indigo-600"
              />
              <QrCode className="w-6 h-6 text-indigo-600" />
              <div>
                <p className="font-medium">Scanner QR Code</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Scannez le QR code sur votre dispositif GPS
                </p>
              </div>
            </label>
            
            <label className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
              <input
                type="radio"
                name="pairingMethod"
                value="manual"
                checked={pairingMethod === 'manual'}
                onChange={(e) => setPairingMethod(e.target.value)}
                className="text-indigo-600"
              />
              <Smartphone className="w-6 h-6 text-indigo-600" />
              <div>
                <p className="font-medium">Saisie manuelle</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Entrez l'IMEI de votre dispositif
                </p>
              </div>
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-medium text-gray-900 dark:text-gray-100">
            Détails du dispositif
          </h5>
          
          {pairingMethod === 'manual' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Numéro IMEI
              </label>
              <input
                type="text"
                value={imei}
                onChange={(e) => setImei(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="123456789012345"
              />
            </div>
          )}
          
          {pairingMethod === 'qr' && (
            <div className="text-center p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
              <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                Cliquez pour scanner le QR code
              </p>
              <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                Scanner QR Code
              </button>
            </div>
          )}
          
          <button
            onClick={handlePairing}
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
          >
            Appairer le dispositif
          </button>
        </div>
      </div>

      {data.devices.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
            Dispositifs appairés
          </h4>
          <div className="space-y-2">
            {data.devices.map((device) => (
              <div key={device.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium">{device.imei}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Type: {device.type}
                  </p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                  {device.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Composant pour l'ajout de capteurs
const SensorStep = ({ data, setData }) => {
  const [selectedSensors, setSelectedSensors] = useState([]);

  const availableSensors = [
    { id: 'tpms', name: 'Capteur de pression des pneus', icon: '🛞' },
    { id: 'fuel', name: 'Capteur de niveau de carburant', icon: '⛽' },
    { id: 'temp', name: 'Capteur de température moteur', icon: '🌡️' },
    { id: 'speed', name: 'Capteur de vitesse', icon: '🏃' },
    { id: 'battery', name: 'Capteur de batterie', icon: '🔋' }
  ];

  const handleSensorToggle = (sensorId) => {
    if (selectedSensors.includes(sensorId)) {
      setSelectedSensors(selectedSensors.filter(id => id !== sensorId));
    } else {
      setSelectedSensors([...selectedSensors, sensorId]);
    }
  };

  const handleAddSensors = () => {
    const newSensors = selectedSensors.map(sensorId => ({
      id: Date.now() + Math.random(),
      type: sensorId,
      name: availableSensors.find(s => s.id === sensorId).name,
      status: 'En attente d\'installation'
    }));
    
    setData({
      ...data,
      sensors: [...data.sensors, ...newSensors]
    });
    setSelectedSensors([]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
        <h4 className="font-medium text-purple-900 dark:text-purple-100 mb-2">
          Capteurs optionnels
        </h4>
        <p className="text-purple-700 dark:text-purple-300 text-sm">
          Ajoutez des capteurs pour surveiller la pression des pneus, le carburant et plus encore.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availableSensors.map((sensor) => (
          <label
            key={sensor.id}
            className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedSensors.includes(sensor.id)
                ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <input
              type="checkbox"
              checked={selectedSensors.includes(sensor.id)}
              onChange={() => handleSensorToggle(sensor.id)}
              className="text-indigo-600"
            />
            <span className="text-2xl">{sensor.icon}</span>
            <div>
              <p className="font-medium">{sensor.name}</p>
            </div>
          </label>
        ))}
      </div>

      {selectedSensors.length > 0 && (
        <button
          onClick={handleAddSensors}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
        >
          Ajouter {selectedSensors.length} capteur(s)
        </button>
      )}

      {data.sensors.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
            Capteurs ajoutés
          </h4>
          <div className="space-y-2">
            {data.sensors.map((sensor) => (
              <div key={sensor.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium">{sensor.name}</p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                  {sensor.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Composant pour l'ajout de chauffeur
const DriverStep = ({ data, setData }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    license: '',
    email: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDriver = {
      id: Date.now(),
      ...formData,
      status: 'Actif',
      vehicleId: data.vehicles[0]?.id
    };
    
    setData({
      ...data,
      drivers: [...data.drivers, newDriver]
    });
    
    setFormData({ name: '', phone: '', license: '', email: '' });
  };

  return (
    <div className="space-y-6">
      <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
        <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">
          Ajout de chauffeur
        </h4>
        <p className="text-orange-700 dark:text-orange-300 text-sm">
          Ajoutez un chauffeur et associez-le à un véhicule pour un suivi complet.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Nom complet *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Jean Dupont"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Téléphone *
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="+33 6 12 34 56 78"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Numéro de permis
            </label>
            <input
              type="text"
              value={formData.license}
              onChange={(e) => setFormData({...formData, license: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="1234567890123456"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="jean.dupont@email.com"
            />
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700"
        >
          Ajouter le chauffeur
        </button>
      </form>

      {data.drivers.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
            Chauffeurs ajoutés
          </h4>
          <div className="space-y-2">
            {data.drivers.map((driver) => (
              <div key={driver.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium">{driver.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {driver.phone}
                  </p>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  {driver.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Composant de finalisation
const CompletionStep = ({ data }) => {
  return (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="w-10 h-10 text-green-600" />
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Configuration terminée !
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Votre flotte est maintenant configurée et prête à être surveillée.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="text-2xl mb-2">🚗</div>
          <p className="font-medium">{data.vehicles.length}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Véhicule(s)</p>
        </div>
        
        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <div className="text-2xl mb-2">📡</div>
          <p className="font-medium">{data.devices.length}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Dispositif(s) GPS</p>
        </div>
        
        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
          <div className="text-2xl mb-2">👤</div>
          <p className="font-medium">{data.drivers.length}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Chauffeur(s)</p>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
          Prochaines étapes
        </h4>
        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>• Installez physiquement les dispositifs GPS dans vos véhicules</li>
          <li>• Activez les capteurs optionnels si ajoutés</li>
          <li>• Commencez à surveiller votre flotte en temps réel</li>
        </ul>
      </div>
    </div>
  );
};

export default OnboardingWizard; 