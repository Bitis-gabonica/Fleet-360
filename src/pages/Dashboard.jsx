import React, { useState, useEffect } from 'react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useFleetConfiguration } from '../hooks/useFleetConfiguration';
import OnboardingWizard from '../components/OnboardingWizard';
import EmptyState from '../components/EmptyState';
import { 
  Search, 
  Bell, 
  Printer,
  Wifi, 
  WifiOff, 
  Car,
  MapPin,
  Activity,
  Battery,
  Clock,
  MoreHorizontal,
  Maximize2,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import { 
  mockStats, 
  mockVehicles, 
  getStatusColor,
  getEnergyColor,
  drivers,
  driversStats,
  courseTypes
} from '../utils/mockData';
import { realTimeSimulation } from '../utils/realTimeSimulation';
import MapModal from '../components/MapModal';

const Dashboard = () => {
  const { user } = useClerkAuth();
  const { isDarkMode } = useTheme();
  const [mapContainer, setMapContainer] = useState(null);
  const [map, setMap] = useState(null);
  const [showMapModal, setShowMapModal] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState(2000);
  const [markers, setMarkers] = useState([]);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [intervalOptions] = useState([
    { value: 1000, label: '1 sec' },
    { value: 2000, label: '2 sec' },
    { value: 5000, label: '5 sec' },
    { value: 10000, label: '10 sec' }
  ]);

  // Configuration de la flotte
  const fleetConfig = useFleetConfiguration();

  // Create custom vehicle marker for Dashboard
  const createDashboardVehicleMarker = (vehicle) => {
    const el = document.createElement('div');
    el.className = 'vehicle-marker';
    
    const statusBg = vehicle.statut === 'En ligne' ? 'bg-green-500' :
                     vehicle.statut === 'En mouvement' ? 'bg-blue-500' :
                     vehicle.statut === 'Déconnecté' ? 'bg-red-500' :
                     'bg-yellow-500';
    
    el.innerHTML = `
      <div class="relative transform -translate-x-1/2 -translate-y-1/2">
        <div class="flex flex-col items-center">
          <!-- Vehicle Icon -->
          <div class="w-10 h-10 ${statusBg} rounded-full flex items-center justify-center shadow-lg border border-white">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
              <path d="M3 4a1 1 0 00-1 1v10a2 2 0 002 2h1a3 3 0 006 0h2a3 3 0 006 0h1a2 2 0 002-2V6a1 1 0 00-1-1H3zM4 6h12v4.5H4V6z"/>
            </svg>
          </div>
        </div>
      </div>
    `;
    
    el.style.cursor = 'pointer';
    
    return el;
  };

  // Initialize simulation once
  useEffect(() => {
    if (fleetConfig.isConfigured && fleetConfig.vehicles.length > 0) {
      // Utiliser les véhicules de la configuration si disponibles
      const configuredVehicles = fleetConfig.vehicles.map(vehicle => ({
        ...vehicle,
        latitude: 48.8566 + (Math.random() - 0.5) * 0.1,
        longitude: 2.3522 + (Math.random() - 0.5) * 0.1,
        speed: Math.floor(Math.random() * 80),
        fuel: Math.floor(Math.random() * 100),
        pressure: Math.floor(Math.random() * 3) + 1.8
      }));
      
      realTimeSimulation.initializeVehicles(configuredVehicles);
      setVehicles(realTimeSimulation.getVehicles());
      
      const handleVehicleUpdate = (updatedVehicles) => {
        setVehicles(updatedVehicles);
      };
      
      realTimeSimulation.addListener(handleVehicleUpdate);
      
      // Auto-start simulation for Dashboard
      if (!realTimeSimulation.isRunning) {
        realTimeSimulation.start(refreshInterval);
        setSimulationRunning(true);
      } else {
        setSimulationRunning(true);
      }
      
      return () => {
        realTimeSimulation.removeListener(handleVehicleUpdate);
      };
    }
  }, [refreshInterval, fleetConfig.isConfigured, fleetConfig.vehicles]);

  // Gestion de l'onboarding
  const handleOnboardingComplete = (onboardingData) => {
    // Mettre à jour la configuration avec les données de l'onboarding
    fleetConfig.updateConfiguration(onboardingData);
    setShowOnboarding(false);
  };

  // Afficher l'état vide si pas de configuration
  if (fleetConfig.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!fleetConfig.isConfigured) {
    return (
      <>
        <EmptyState onStartOnboarding={() => setShowOnboarding(true)} />
        <OnboardingWizard
          isOpen={showOnboarding}
          onClose={() => setShowOnboarding(false)}
          onComplete={handleOnboardingComplete}
        />
      </>
    );
  }

  // Initialize Mapbox
  useEffect(() => {
    if (mapContainer && !map) {
      mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M29iazA2Z2gycXA4N2pmbDZka3EifQ.rJcFIG214AriISLbB6B5aw'; // Fallback to demo token
      
      const mapStyle = isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11';
      
      const mapInstance = new mapboxgl.Map({
        container: mapContainer,
        style: mapStyle,
        center: [-17.4441, 14.7167], // Dakar coordinates
        zoom: 11
      });

      // Wait for map to load before adding controls and markers
      mapInstance.on('load', () => {
        try {
          // Add navigation control
          mapInstance.addControl(new mapboxgl.NavigationControl(), 'top-right');
        } catch (error) {
          console.warn('Error initializing map controls:', error);
        }
      });

      setMap(mapInstance);
    }

    return () => {
      if (map) {
        try {
          map.remove();
        } catch (error) {
          console.warn('Error removing map:', error);
        }
      }
    };
  }, [mapContainer]);

  // Update map style when theme changes
  useEffect(() => {
    if (map && map.loaded()) {
      const newStyle = isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11';
      map.setStyle(newStyle);
    }
  }, [isDarkMode, map]);

  // Update markers when vehicles change
  useEffect(() => {
    if (map && map.loaded() && vehicles.length > 0) {
      // Clear existing markers
      markers.forEach(marker => {
        try {
          marker.remove();
        } catch (error) {
          console.warn('Error removing marker:', error);
        }
      });
      const newMarkers = [];

      // Add updated vehicles
      vehicles.forEach(vehicle => {
        try {
          // Create custom marker element
          const markerElement = createDashboardVehicleMarker(vehicle);
          
          const marker = new mapboxgl.Marker(markerElement)
            .setLngLat([vehicle.lng, vehicle.lat])
            .setPopup(new mapboxgl.Popup({
              offset: 15,
              closeButton: true,
              closeOnClick: false
            }).setHTML(`
              <div class="p-3">
                <h3 class="font-semibold text-gray-900">${vehicle.name}</h3>
                <p class="text-sm text-gray-600">${vehicle.emplacement}</p>
                <div class="mt-2 space-y-1">
                  <p class="text-xs"><span class="font-medium">Statut:</span> ${vehicle.statut}</p>
                  <p class="text-xs"><span class="font-medium">Vitesse:</span> ${vehicle.vitesse}</p>
                  <p class="text-xs"><span class="font-medium">Énergie:</span> ${vehicle.energie}</p>
                  <p class="text-xs"><span class="font-medium">Direction:</span> ${Math.round(vehicle.direction || 0)}°</p>
                </div>
              </div>
            `))
            .addTo(map);
          
          newMarkers.push(marker);
        } catch (error) {
          console.warn('Error creating marker for vehicle:', vehicle.name, error);
        }
      });

      setMarkers(newMarkers);
    }
  }, [map, vehicles]);

  // Contrôles de simulation
  const toggleSimulation = () => {
    if (simulationRunning) {
      realTimeSimulation.stop();
      setSimulationRunning(false);
    } else {
      realTimeSimulation.start(refreshInterval);
      setSimulationRunning(true);
    }
  };

  const resetSimulation = () => {
    realTimeSimulation.stop();
    realTimeSimulation.initializeVehicles(mockVehicles);
    setVehicles(realTimeSimulation.getVehicles());
    setSimulationRunning(false);
  };

  const changeInterval = (newInterval) => {
    setRefreshInterval(newInterval);
    if (simulationRunning) {
      realTimeSimulation.setUpdateInterval(newInterval);
    }
  };

  const StatCard = ({ title, value, icon: Icon, bgColor, textColor }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">{value.toLocaleString()}</p>
        </div>
        <div className={`p-2 sm:p-3 rounded-lg ${bgColor}`}>
          <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${textColor}`} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Tableau de Bord de Suivi</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">Gestion de Flotte</p>
          </div>
          
          {/* Controls */}
          <div className="flex items-center space-x-2">
            {/* Demo State Controls */}
            <div className="flex items-center space-x-1 bg-gray-50 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => fleetConfig.setDemoState('empty')}
                className="p-2 rounded bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs"
                title="État vide"
              >
                Vide
              </button>
              <button
                onClick={() => fleetConfig.setDemoState('partial')}
                className="p-2 rounded bg-yellow-100 text-yellow-600 hover:bg-yellow-200 text-xs"
                title="État partiel"
              >
                Partiel
              </button>
              <button
                onClick={() => fleetConfig.setDemoState('configured')}
                className="p-2 rounded bg-green-100 text-green-600 hover:bg-green-200 text-xs"
                title="État configuré"
              >
                Configuré
              </button>
            </div>

            {/* Simulation Controls */}
            <div className="flex items-center space-x-1 bg-gray-50 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={toggleSimulation}
                className={`p-2 rounded transition-colors ${
                  simulationRunning ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                }`}
                title={simulationRunning ? 'Arrêter la simulation temps réel' : 'Démarrer la simulation temps réel'}
              >
                {simulationRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                onClick={resetSimulation}
                className="p-2 rounded bg-orange-100 text-orange-600 hover:bg-orange-200"
                title="Réinitialiser la simulation"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <select
                value={refreshInterval}
                onChange={(e) => changeInterval(Number(e.target.value))}
                className="text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-gray-900 dark:text-white"
                title="Intervalle de mise à jour"
              >
                {intervalOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <StatCard 
            title="Véhicules en Ligne" 
            value={vehicles.filter(v => v.statut === 'En ligne').length} 
            icon={Car} 
            bgColor="bg-green-100"
            textColor="text-green-600"
          />
          <StatCard 
            title="Véhicules en Mouvement" 
            value={vehicles.filter(v => v.statut === 'En mouvement').length} 
            icon={Activity} 
            bgColor="bg-blue-100"
            textColor="text-blue-600"
          />
          <StatCard 
            title="Véhicules Déconnectés" 
            value={vehicles.filter(v => v.statut === 'Déconnecté').length} 
            icon={WifiOff} 
            bgColor="bg-red-100"
            textColor="text-red-600"
          />
        </div>

        {/* Map Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6 sm:mb-8">
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100 dark:border-gray-700">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Aperçu de la Carte</h2>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setShowMapModal(true)}
                className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                title="Ouvrir en plein écran"
              >
                <Maximize2 className="h-4 w-4 mr-1" />
                Plein écran
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <MoreHorizontal className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
          <div className="p-4 sm:p-6">
            <div 
              ref={setMapContainer}
              className="h-64 sm:h-80 lg:h-96 w-full rounded-lg"
              style={{ minHeight: '256px' }}
            />
          </div>
        </div>

        {/* Courses en Cours */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6 sm:mb-8">
          <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Courses en Cours</h2>
              <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                {driversStats.enCourse} actives
              </span>
            </div>
          </div>
          <div className="p-4 sm:p-6">
            {drivers.filter(driver => driver.statut === 'en_course').length > 0 ? (
              <div className="space-y-4">
                {drivers
                  .filter(driver => driver.statut === 'en_course')
                  .map((driver) => (
                    <div key={driver.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                            {driver.prenom.charAt(0)}{driver.nom.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {driver.prenom} {driver.nom}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {driver.vehiculeAssocie}
                          </p>
                        </div>
                      </div>
                                                                   <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            driver.courseActuelle.type === 'livraison' ? 'bg-blue-100 text-blue-800' :
                            driver.courseActuelle.type === 'recuperation' ? 'bg-green-100 text-green-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {courseTypes[driver.courseActuelle.type]?.label || driver.courseActuelle.type}
                          </span>
                          {driver.courseActuelle.priorite === 'urgente' && (
                            <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                              URGENT
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          → {driver.courseActuelle.destination}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Aucune course en cours</p>
              </div>
            )}
          </div>
        </div>

        {/* Missions en Cours */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6 sm:mb-8">
          <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Missions en Cours</h2>
              <span className="text-xs text-gray-500 dark:text-gray-400 bg-purple-100 dark:bg-purple-900/30 px-2 py-1 rounded-full">
                {driversStats.enMission} actives
              </span>
            </div>
          </div>
          <div className="p-4 sm:p-6">
            {drivers.filter(driver => driver.statut === 'en_mission').length > 0 ? (
              <div className="space-y-4">
                {drivers
                  .filter(driver => driver.statut === 'en_mission')
                  .map((driver) => (
                    <div key={driver.id} className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                            {driver.prenom.charAt(0)}{driver.nom.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {driver.prenom} {driver.nom}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {driver.vehiculeAssocie}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 text-xs rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 font-medium">
                            MISSION
                          </span>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            driver.courseActuelle.type === 'transport_officiel' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400' :
                            driver.courseActuelle.type === 'intervention' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400' :
                            driver.courseActuelle.type === 'logistique' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' :
                            driver.courseActuelle.type === 'accompagnement' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400' :
                            'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                          }`}>
                            {driver.courseActuelle.type === 'transport_officiel' ? 'Transport Officiel' :
                             driver.courseActuelle.type === 'intervention' ? 'Intervention' :
                             driver.courseActuelle.type === 'logistique' ? 'Logistique' :
                             driver.courseActuelle.type === 'accompagnement' ? 'Accompagnement' :
                             driver.courseActuelle.type}
                          </span>
                          {driver.courseActuelle.priorite === 'urgente' && (
                            <span className="px-2 py-1 text-xs rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400">
                              URGENT
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          → {driver.courseActuelle.destination}
                        </p>
                        {driver.courseActuelle.organisation && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {driver.courseActuelle.organisation}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">Aucune mission en cours</p>
              </div>
            )}
          </div>
        </div>

        {/* List Point List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Liste des Véhicules</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 sm:mt-0 sm:hidden">Faites glisser horizontalement pour voir toutes les colonnes</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500" />
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[150px]">
                    ID Véhicule
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[120px]">
                    N° IMEI
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[140px]">
                    Date & Heure
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[180px]">
                    Adresse
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[100px]">
                    Vitesse
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[120px]">
                    Kilométrage
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[120px]">
                    Stationné
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[100px]">
                    Batterie
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[120px]">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {vehicles.map((vehicle, index) => (
                  <tr key={vehicle.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500" />
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`flex-shrink-0 h-6 w-6 sm:h-8 sm:w-8 rounded-full flex items-center justify-center ${
                          vehicle.statut === 'En ligne' ? 'bg-green-100' :
                          vehicle.statut === 'En mouvement' ? 'bg-blue-100' :
                          vehicle.statut === 'Déconnecté' ? 'bg-red-100' :
                          'bg-yellow-100'
                        }`}>
                          <Car className={`h-3 w-3 sm:h-4 sm:w-4 ${
                            vehicle.statut === 'En ligne' ? 'text-green-600' :
                            vehicle.statut === 'En mouvement' ? 'text-blue-600' :
                            vehicle.statut === 'Déconnecté' ? 'text-red-600' :
                            'text-yellow-600'
                          }`} />
                        </div>
                        <div className="ml-2 sm:ml-3">
                          <div className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">{vehicle.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-gray-300">
                      45678909{index + 1}766
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-gray-300">
                      {new Date().toLocaleString('fr-FR', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-gray-300">
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 dark:text-gray-500 mr-1" />
                        <span className="truncate max-w-[120px] sm:max-w-none">{vehicle.emplacement}</span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-gray-300">
                      <div className="flex items-center">
                        <Activity className={`h-3 w-3 sm:h-4 sm:w-4 mr-1 ${
                          vehicle.speed > 0 ? 'text-blue-500' : 'text-gray-400 dark:text-gray-500'
                        }`} />
                        {vehicle.vitesse}
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-gray-300">
                      1,{240 + index * 100} KM
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 dark:text-gray-300">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 dark:text-gray-500 mr-1" />
                        {vehicle.temps}
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-2 h-2 rounded-full mr-2" 
                             style={{ backgroundColor: getEnergyColor(vehicle.energie) === 'text-green-600' ? '#22C55E' : 
                                                      getEnergyColor(vehicle.energie) === 'text-yellow-600' ? '#EAB308' : '#EF4444' }}>
                        </div>
                        <span className="text-xs sm:text-sm font-medium">{vehicle.energie}</span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(vehicle.statut)}`}>
                        <span className="hidden sm:inline">{vehicle.statut}</span>
                        <span className="sm:hidden">{vehicle.statut === 'En ligne' ? 'En ligne' : vehicle.statut === 'Hors ligne' ? 'Hors ligne' : vehicle.statut}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Map Modal */}
      <MapModal
        isOpen={showMapModal}
        onClose={() => setShowMapModal(false)}
      />
    </div>
  );
};

export default Dashboard; 