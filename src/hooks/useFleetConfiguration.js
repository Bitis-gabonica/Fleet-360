import { useState, useEffect } from 'react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';

export const useFleetConfiguration = () => {
  const { user, getOrganizationId } = useClerkAuth();
  const [configuration, setConfiguration] = useState({
    vehicles: [],
    devices: [],
    drivers: [],
    sensors: [],
    isConfigured: false,
    loading: true
  });

  // Simuler la récupération des données de configuration depuis l'API
  useEffect(() => {
    const fetchConfiguration = async () => {
      try {
        // Simulation d'un appel API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Pour la démo, on simule des données selon le type d'utilisateur
        const mockData = getMockConfigurationData();
        
        setConfiguration({
          ...mockData,
          loading: false
        });
      } catch (error) {
        console.error('Erreur lors du chargement de la configuration:', error);
        setConfiguration(prev => ({ ...prev, loading: false }));
      }
    };

    if (user) {
      fetchConfiguration();
    }
  }, [user]);

  const getMockConfigurationData = () => {
    // Simulation de données selon le type d'utilisateur
    if (!user) return { vehicles: [], devices: [], drivers: [], sensors: [], isConfigured: false };

    const userRole = user.publicMetadata?.role || user.unsafeMetadata?.role;
    
    // Pour la démo, on simule différents états de configuration
    const demoState = localStorage.getItem('fleet360_demo_state') || 'empty';
    
    switch (demoState) {
      case 'configured':
        return {
          vehicles: [
            {
              id: 1,
              registrationNumber: 'AB-123-CD',
              brand: 'Renault',
              model: 'Clio',
              year: '2020',
              fuelType: 'DIESEL',
              status: 'En ligne',
              lastSeen: new Date().toISOString(),
              deviceId: 1,
              driverId: 1
            }
          ],
          devices: [
            {
              id: 1,
              imei: '123456789012345',
              type: 'GPS',
              status: 'Connecté',
              vehicleId: 1,
              lastSignal: new Date().toISOString()
            }
          ],
          drivers: [
            {
              id: 1,
              name: 'Jean Dupont',
              phone: '+33 6 12 34 56 78',
              license: '1234567890123456',
              email: 'jean.dupont@email.com',
              status: 'Actif',
              vehicleId: 1
            }
          ],
          sensors: [
            {
              id: 1,
              type: 'tpms',
              name: 'Capteur de pression des pneus',
              status: 'Actif',
              vehicleId: 1
            },
            {
              id: 2,
              type: 'fuel',
              name: 'Capteur de niveau de carburant',
              status: 'Actif',
              vehicleId: 1
            }
          ],
          isConfigured: true
        };
        
      case 'partial':
        return {
          vehicles: [
            {
              id: 1,
              registrationNumber: 'AB-123-CD',
              brand: 'Renault',
              model: 'Clio',
              year: '2020',
              fuelType: 'DIESEL',
              status: 'En attente d\'appairage',
              lastSeen: null,
              deviceId: null,
              driverId: null
            }
          ],
          devices: [],
          drivers: [],
          sensors: [],
          isConfigured: false
        };
        
      default: // 'empty'
        return {
          vehicles: [],
          devices: [],
          drivers: [],
          sensors: [],
          isConfigured: false
        };
    }
  };

  const updateConfiguration = (newData) => {
    setConfiguration(prev => ({
      ...prev,
      ...newData,
      isConfigured: newData.vehicles?.length > 0 && newData.devices?.length > 0
    }));
  };

  const addVehicle = (vehicle) => {
    const newVehicle = {
      id: Date.now(),
      ...vehicle,
      status: 'En attente d\'appairage',
      lastSeen: null,
      deviceId: null,
      driverId: null
    };
    
    setConfiguration(prev => ({
      ...prev,
      vehicles: [...prev.vehicles, newVehicle]
    }));
  };

  const addDevice = (device) => {
    const newDevice = {
      id: Date.now(),
      ...device,
      status: 'En attente de connexion',
      lastSignal: null
    };
    
    setConfiguration(prev => ({
      ...prev,
      devices: [...prev.devices, newDevice]
    }));
  };

  const addDriver = (driver) => {
    const newDriver = {
      id: Date.now(),
      ...driver,
      status: 'Actif'
    };
    
    setConfiguration(prev => ({
      ...prev,
      drivers: [...prev.drivers, newDriver]
    }));
  };

  const addSensor = (sensor) => {
    const newSensor = {
      id: Date.now(),
      ...sensor,
      status: 'En attente d\'installation'
    };
    
    setConfiguration(prev => ({
      ...prev,
      sensors: [...prev.sensors, newSensor]
    }));
  };

  const pairDeviceToVehicle = (deviceId, vehicleId) => {
    setConfiguration(prev => ({
      ...prev,
      devices: prev.devices.map(device => 
        device.id === deviceId 
          ? { ...device, vehicleId, status: 'Connecté' }
          : device
      ),
      vehicles: prev.vehicles.map(vehicle => 
        vehicle.id === vehicleId 
          ? { ...vehicle, deviceId, status: 'En ligne' }
          : vehicle
      )
    }));
  };

  const assignDriverToVehicle = (driverId, vehicleId) => {
    setConfiguration(prev => ({
      ...prev,
      drivers: prev.drivers.map(driver => 
        driver.id === driverId 
          ? { ...driver, vehicleId }
          : driver
      ),
      vehicles: prev.vehicles.map(vehicle => 
        vehicle.id === vehicleId 
          ? { ...vehicle, driverId }
          : vehicle
      )
    }));
  };

  const setDemoState = (state) => {
    localStorage.setItem('fleet360_demo_state', state);
    // Recharger la configuration
    const mockData = getMockConfigurationData();
    setConfiguration({
      ...mockData,
      loading: false
    });
  };

  return {
    ...configuration,
    updateConfiguration,
    addVehicle,
    addDevice,
    addDriver,
    addSensor,
    pairDeviceToVehicle,
    assignDriverToVehicle,
    setDemoState
  };
}; 