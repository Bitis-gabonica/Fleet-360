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

// 1. Le Wizard principal
const OnboardingWizard = ({ isOpen, onClose, onComplete }) => {
    const { user } = useClerkAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);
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
            title: 'Ajoutez vos véhicules',
            description: 'Ajoutez un ou plusieurs véhicules à votre flotte.',
            icon: Car,
            component: <VehicleStep data={onboardingData} setData={setOnboardingData} />
        },
        {
            id: 2,
            title: 'Appairez vos GPS',
            description: 'Connectez un ou plusieurs dispositifs GPS.',
            icon: Wifi,
            component: <DevicePairingStep data={onboardingData} setData={setOnboardingData} />
        },
        {
            id: 3,
            title: 'Ajoutez des capteurs (optionnel)',
            description: 'Surveillez la pression des pneus, le carburant et plus encore.',
            icon: Settings,
            component: <SensorStep data={onboardingData} setData={setOnboardingData} />
        },
        {
            id: 4,
            title: 'Ajoutez un chauffeur (optionnel)',
            description: 'Associez un chauffeur à votre véhicule.',
            icon: User,
            component: <DriverStep data={onboardingData} setData={setOnboardingData} />
        },
        {
            id: 5,
            title: 'Configuration terminée !',
            description: 'Votre flotte est prête à être surveillée.',
            icon: CheckCircle,
            component: <CompletionStep data={onboardingData} />
        }
    ];

    const handleNext = async () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        } else {
            setIsSubmitting(true);
            setSubmitError(null);
            try {
                await onComplete(onboardingData);
            } catch (error) {
                setSubmitError("Erreur lors de l'enregistrement de la configuration.");
                setIsSubmitting(false);
            }
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleSkip = () => {
        if (currentStep < steps.length) setCurrentStep(currentStep + 1);
    };

    const currentStepData = steps[currentStep - 1];
    const isLastStep = currentStep === steps.length;
    const canSkip = currentStep === 3 || currentStep === 4;

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="bg-indigo-600 text-white p-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold">Configuration de votre flotte</h2>
                        <button onClick={onClose} className="text-white hover:text-gray-200">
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
                                disabled={isSubmitting}
                            >
                                <span>{isLastStep ? 'Terminer' : 'Suivant'}</span>
                                {!isLastStep && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                    {submitError && <div className="text-red-600 mt-2">{submitError}</div>}
                </div>
            </div>
        </div>
    );
};

// 2. Étape : Ajout MULTIPLE de véhicules
const VehicleStep = ({ data, setData }) => {
    const [formData, setFormData] = useState({
        registrationNumber: '',
        brand: '',
        model: '',
        year: '',
        fuelType: ''
    });

    // Ajout d'un véhicule à la liste (et reset le formulaire)
    const handleAddVehicle = (e) => {
        e.preventDefault();
        if (!formData.registrationNumber || !formData.brand || !formData.model) return;
        setData({
            ...data,
            vehicles: [...data.vehicles, {
                id: Date.now(),
                ...formData,
                status: 'En attente d\'appairage',
                lastSeen: null
            }]
        });
        setFormData({
            registrationNumber: '',
            brand: '',
            model: '',
            year: '',
            fuelType: ''
        });
    };

    return (
        <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                    Informations du véhicule
                </h4>
                <p className="text-blue-700 dark:text-blue-300 text-sm">
                    Ajoutez les informations de base, puis cliquez sur "Ajouter à la liste".
                    Vous pouvez ajouter autant de véhicules que nécessaire avant de passer à l’étape suivante.
                </p>
            </div>
            <form onSubmit={handleAddVehicle} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Numéro d'immatriculation *
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.registrationNumber}
                            onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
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
                            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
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
                            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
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
                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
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
                        onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value="">Sélectionner</option>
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
                    Ajouter à la liste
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

// Les autres étapes (DevicePairingStep, SensorStep, DriverStep, CompletionStep) restent inchangées, tu n’as pas besoin de les modifier pour cette fonctionnalité.

export default OnboardingWizard;
