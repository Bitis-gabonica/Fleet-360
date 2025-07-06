import React, { useState, useEffect } from 'react';
import { 
  X, 
  Maximize2, 
  Minimize2, 
  RefreshCw, 
  Filter, 
  MapPin,
  Car,
  Activity,
  Clock,
  Battery,
  Navigation,
  Settings,
  Eye,
  EyeOff,
  Layers,
  ChevronDown,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import { mockVehicles, getStatusColor } from '../utils/mockData';
import { realTimeSimulation } from '../utils/realTimeSimulation';
import { useTheme } from '../contexts/ThemeContext';

const MapModal = ({ isOpen, onClose }) => {
  const { isDarkMode } = useTheme();
  const [mapContainer, setMapContainer] = useState(null);
  const [map, setMap] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(2000);
  const [filterOpen, setFilterOpen] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    'En ligne': true,
    'En mouvement': true,
    'Déconnecté': true,
    'Maintenance': true
  });
  const [mapStyle, setMapStyle] = useState(isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11');
  const [markers, setMarkers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [intervalOptions] = useState([
    { value: 1000, label: '1 sec (Rapide)' },
    { value: 2000, label: '2 sec (Normal)' },
    { value: 5000, label: '5 sec (Lent)' },
    { value: 10000, label: '10 sec (Très lent)' }
  ]);

  const mapStyles = [
    { id: 'mapbox://styles/mapbox/light-v11', name: 'Clair', icon: '☀️' },
    { id: 'mapbox://styles/mapbox/dark-v11', name: 'Sombre', icon: '🌙' },
    { id: 'mapbox://styles/mapbox/satellite-v9', name: 'Satellite', icon: '🛰️' },
    { id: 'mapbox://styles/mapbox/streets-v12', name: 'Rues', icon: '🗺️' }
  ];

  // Update map style when theme changes
  useEffect(() => {
    const newStyle = isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11';
    setMapStyle(newStyle);
    if (map && map.loaded()) {
      map.setStyle(newStyle);
    }
  }, [isDarkMode, map]);

  // Initialize simulation when modal opens
  useEffect(() => {
    if (isOpen) {
      // Initialiser la simulation si pas déjà fait
      if (!realTimeSimulation.isRunning) {
        realTimeSimulation.initializeVehicles(mockVehicles);
      }
      
      setVehicles(realTimeSimulation.getVehicles());
      
      // Ajouter un listener pour les mises à jour
      const handleVehicleUpdate = (updatedVehicles) => {
        setVehicles(updatedVehicles);
      };
      
      realTimeSimulation.addListener(handleVehicleUpdate);
      
      return () => {
        realTimeSimulation.removeListener(handleVehicleUpdate);
      };
    }
  }, [isOpen]); // Seulement quand la modal s'ouvre

  // Initialize map
  useEffect(() => {
    if (isOpen && mapContainer && !map) {
      mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M29iazA2Z2gycXA4N2pmbDZka3EifQ.rJcFIG214AriISLbB6B5aw';
      
      const mapInstance = new mapboxgl.Map({
        container: mapContainer,
        style: mapStyle,
        center: [-17.4441, 14.7167], // Dakar coordinates
        zoom: 11
      });

      // Wait for map to load before adding controls
      mapInstance.on('load', () => {
        try {
          // Add navigation control
          mapInstance.addControl(new mapboxgl.NavigationControl(), 'top-right');
          
          // Add fullscreen control
          mapInstance.addControl(new mapboxgl.FullscreenControl(), 'top-right');

          // Add scale control
          mapInstance.addControl(new mapboxgl.ScaleControl(), 'bottom-right');
        } catch (error) {
          console.warn('Error adding controls:', error);
        }
      });

      setMap(mapInstance);
    }

    return () => {
      // Cleanup only on unmount, not on every render
    };
  }, [isOpen, mapContainer, mapStyle]);

  // Cleanup when modal closes
  useEffect(() => {
    if (!isOpen && map) {
      // Clear markers first
      markers.forEach(marker => {
        try {
          marker.remove();
        } catch (error) {
          console.warn('Error removing marker:', error);
        }
      });
      setMarkers([]);
      
      // Remove map with error handling
      try {
        map.remove();
      } catch (error) {
        console.warn('Error removing map:', error);
      }
      setMap(null);
    }
  }, [isOpen, map, markers]);

  // Create custom vehicle marker
  const createVehicleMarker = (vehicle) => {
    const el = document.createElement('div');
    el.className = 'vehicle-marker';
    
    const statusColor = vehicle.statut === 'En ligne' ? '#22C55E' :
                        vehicle.statut === 'En mouvement' ? '#3B82F6' :
                        vehicle.statut === 'Déconnecté' ? '#EF4444' :
                        '#EAB308';
    
    const statusBg = vehicle.statut === 'En ligne' ? 'bg-green-500' :
                     vehicle.statut === 'En mouvement' ? 'bg-blue-500' :
                     vehicle.statut === 'Déconnecté' ? 'bg-red-500' :
                     'bg-yellow-500';
    
    el.innerHTML = `
      <div class="relative transform -translate-x-1/2 -translate-y-1/2">
        <div class="flex flex-col items-center">
          <!-- Vehicle Icon -->
          <div class="w-12 h-12 ${statusBg} rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
              <path d="M3 4a1 1 0 00-1 1v10a2 2 0 002 2h1a3 3 0 006 0h2a3 3 0 006 0h1a2 2 0 002-2V6a1 1 0 00-1-1H3zM4 6h12v4.5H4V6z"/>
            </svg>
          </div>
          <!-- Vehicle Name -->
          <div class="mt-1 px-2 py-0.5 bg-white border border-gray-200 rounded-md shadow-sm">
            <span class="text-xs font-medium text-gray-900">${vehicle.name}</span>
          </div>
          <!-- Status Indicator -->
          <div class="absolute -top-1 -right-1 w-3 h-3 ${statusBg} rounded-full border border-white"></div>
        </div>
      </div>
    `;
    
    el.style.cursor = 'pointer';
    
    return el;
  };

  // Update markers when vehicles change
  useEffect(() => {
    if (map && map.loaded() && vehicles.length > 0) {
      // Si on a des markers existants, on les met à jour au lieu de les recréer
      if (markers.length > 0) {
        // Mise à jour en temps réel - animation fluide
        markers.forEach((marker, index) => {
          const vehicle = vehicles.find(v => v.id === marker.vehicle?.id);
          if (vehicle && activeFilters[vehicle.statut]) {
            // Animation fluide vers la nouvelle position
            const currentLngLat = marker.getLngLat();
            const newLngLat = [vehicle.lng, vehicle.lat];
            
            // Si la position a changé significativement, animer
            const distance = Math.sqrt(
              Math.pow(currentLngLat.lng - newLngLat[0], 2) + 
              Math.pow(currentLngLat.lat - newLngLat[1], 2)
            );
            
            if (distance > 0.0001) { // ~10m
              // Animation fluide
              const steps = 20;
              const deltaLng = (newLngLat[0] - currentLngLat.lng) / steps;
              const deltaLat = (newLngLat[1] - currentLngLat.lat) / steps;
              
              let step = 0;
              const animate = () => {
                if (step < steps) {
                  const lng = currentLngLat.lng + (deltaLng * step);
                  const lat = currentLngLat.lat + (deltaLat * step);
                  marker.setLngLat([lng, lat]);
                  step++;
                  requestAnimationFrame(animate);
                }
              };
              animate();
            }
            
            // Mettre à jour le popup avec les nouvelles données
            marker.setPopup(new mapboxgl.Popup({
              offset: 25,
              closeButton: true,
              closeOnClick: false
            }).setHTML(`
              <div class="p-4 min-w-64">
                <div class="flex items-center justify-between mb-3">
                  <h3 class="font-semibold text-gray-900">${vehicle.name}</h3>
                  <span class="px-2 py-1 text-xs rounded-full ${
                    vehicle.statut === 'En ligne' ? 'bg-green-100 text-green-800' :
                    vehicle.statut === 'En mouvement' ? 'bg-blue-100 text-blue-800' :
                    vehicle.statut === 'Déconnecté' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }">${vehicle.statut}</span>
                </div>
                <div class="space-y-2">
                  <div class="flex items-center text-sm text-gray-600">
                    <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    ${vehicle.emplacement}
                  </div>
                  <div class="flex items-center text-sm text-gray-600">
                    <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Vitesse: ${vehicle.vitesse}
                  </div>
                  <div class="flex items-center text-sm text-gray-600">
                    <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v4.5l9 4.5-9 4.5v4.5h18v-4.5l-9-4.5 9-4.5V3" />
                    </svg>
                    Énergie: ${vehicle.energie}
                  </div>
                  <div class="flex items-center text-sm text-gray-600">
                    <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Dernière mise à jour: ${new Date().toLocaleTimeString('fr-FR')}
                  </div>
                  <div class="flex items-center text-sm text-gray-600">
                    <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    Direction: ${Math.round(vehicle.direction || 0)}°
                  </div>
                </div>
                <div class="mt-3 pt-3 border-t border-gray-200">
                  <button 
                    onclick="window.selectVehicle('${vehicle.id}')"
                    class="w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Voir les détails
                  </button>
                </div>
              </div>
            `));
          } else if (!activeFilters[vehicle?.statut]) {
            // Cacher le marker si filtré
            marker.remove();
          }
        });
      } else {
        // Première création des markers
        const newMarkers = [];

        vehicles.forEach(vehicle => {
          if (activeFilters[vehicle.statut]) {
            try {
              // Create custom marker element
              const markerElement = createVehicleMarker(vehicle);
              
              const marker = new mapboxgl.Marker(markerElement)
                .setLngLat([vehicle.lng, vehicle.lat])
                .setPopup(new mapboxgl.Popup({
                  offset: 25,
                  closeButton: true,
                  closeOnClick: false
                }).setHTML(`
                  <div class="p-4 min-w-64">
                    <div class="flex items-center justify-between mb-3">
                      <h3 class="font-semibold text-gray-900">${vehicle.name}</h3>
                      <span class="px-2 py-1 text-xs rounded-full ${
                        vehicle.statut === 'En ligne' ? 'bg-green-100 text-green-800' :
                        vehicle.statut === 'En mouvement' ? 'bg-blue-100 text-blue-800' :
                        vehicle.statut === 'Déconnecté' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }">${vehicle.statut}</span>
                    </div>
                    <div class="space-y-2">
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        ${vehicle.emplacement}
                      </div>
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Vitesse: ${vehicle.vitesse}
                      </div>
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v4.5l9 4.5-9 4.5v4.5h18v-4.5l-9-4.5 9-4.5V3" />
                        </svg>
                        Énergie: ${vehicle.energie}
                      </div>
                      <div class="flex items-center text-sm text-gray-600">
                        <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Dernière mise à jour: ${new Date().toLocaleTimeString('fr-FR')}
                      </div>
                    </div>
                    <div class="mt-3 pt-3 border-t border-gray-200">
                      <button 
                        onclick="window.selectVehicle('${vehicle.id}')"
                        class="w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                      >
                        Voir les détails
                      </button>
                    </div>
                  </div>
                `))
                .addTo(map);
              
              // Stocker la référence du véhicule dans le marker
              marker.vehicle = vehicle;
              newMarkers.push(marker);
            } catch (error) {
              console.warn('Error creating marker for vehicle:', vehicle.name, error);
            }
          }
        });

        setMarkers(newMarkers);
      }
    }
  }, [map, vehicles, activeFilters]);

  // Auto-refresh functionality
  useEffect(() => {
    if (autoRefresh && isOpen) {
      const interval = setInterval(() => {
        // Simulate real-time updates
        console.log('Refreshing vehicle positions...');
        // Here you would fetch new data from your API
      }, refreshInterval);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, isOpen]);

  // Handle map style change
  const handleStyleChange = (style) => {
    if (map) {
      map.setStyle(style);
      setMapStyle(style);
    }
  };

  // Handle filter toggle
  const handleFilterToggle = (status) => {
    setActiveFilters(prev => ({
      ...prev,
      [status]: !prev[status]
    }));
  };

  // Handle vehicle selection
  useEffect(() => {
    window.selectVehicle = (vehicleId) => {
      const vehicle = mockVehicles.find(v => v.id === vehicleId);
      setSelectedVehicle(vehicle);
    };
  }, []);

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50" onClick={onClose}>
      <div 
        className="absolute inset-4 bg-white rounded-lg shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold text-gray-900">Carte de Suivi en Temps Réel</h2>
            <div className="flex items-center space-x-2">
              <div className={`h-2 w-2 rounded-full ${autoRefresh ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              <span className="text-sm text-gray-600">
                {autoRefresh ? 'Mise à jour automatique' : 'Mise à jour manuelle'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Simulation controls */}
            <div className="flex items-center space-x-1 bg-gray-50 rounded-lg p-1">
              <button
                onClick={toggleSimulation}
                className={`p-1 rounded transition-colors ${
                  simulationRunning ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                }`}
                title={simulationRunning ? 'Arrêter la simulation' : 'Démarrer la simulation'}
              >
                {simulationRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                onClick={resetSimulation}
                className="p-1 rounded bg-orange-100 text-orange-600 hover:bg-orange-200"
                title="Réinitialiser la simulation"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <select
                value={refreshInterval}
                onChange={(e) => changeInterval(Number(e.target.value))}
                className="text-xs bg-white border border-gray-300 rounded px-2 py-1"
                title="Intervalle de mise à jour"
              >
                {intervalOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Auto-refresh toggle */}
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`p-2 rounded-lg transition-colors ${
                autoRefresh ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
              }`}
              title="Actualisation automatique"
            >
              <RefreshCw className={`h-4 w-4 ${autoRefresh ? 'animate-spin' : ''}`} />
            </button>

            {/* Filter toggle */}
            <div className="relative">
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
                title="Filtres"
              >
                <Filter className="h-4 w-4" />
              </button>
              
              {filterOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setFilterOpen(false)}></div>
                  <div className="absolute right-0 top-12 z-20 w-64 bg-white rounded-lg shadow-lg border border-gray-200">
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 mb-3">Filtrer par statut</h3>
                      <div className="space-y-2">
                        {Object.entries(activeFilters).map(([status, isActive]) => (
                          <label key={status} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={isActive}
                              onChange={() => handleFilterToggle(status)}
                              className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="text-sm text-gray-700">{status}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Layers toggle */}
            <div className="relative">
              <button
                onClick={() => setLayersOpen(!layersOpen)}
                className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
                title="Styles de carte"
              >
                <Layers className="h-4 w-4" />
              </button>
              
              {layersOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLayersOpen(false)}></div>
                  <div className="absolute right-0 top-12 z-20 w-48 bg-white rounded-lg shadow-lg border border-gray-200">
                    <div className="p-2">
                      {mapStyles.map((style) => (
                        <button
                          key={style.id}
                          onClick={() => {
                            handleStyleChange(style.id);
                            setLayersOpen(false);
                          }}
                          className={`w-full flex items-center px-3 py-2 rounded-md text-sm transition-colors ${
                            mapStyle === style.id
                              ? 'bg-blue-100 text-blue-900'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          <span className="mr-2">{style.icon}</span>
                          {style.name}
                          {mapStyle === style.id && (
                            <CheckCircle2 className="ml-auto h-4 w-4 text-blue-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
              title="Fermer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Map Container */}
        <div className="relative h-full">
          <div 
            ref={setMapContainer}
            className="h-full w-full"
            style={{ height: 'calc(100% - 73px)' }}
          />
          
          {/* Vehicle count overlay */}
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2">
            <div className="text-sm text-gray-600">
              <span className="font-medium text-gray-900">
                {mockVehicles.filter(v => activeFilters[v.statut]).length}
              </span> véhicules affichés
            </div>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Légende</h4>
            <div className="space-y-1">
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span className="text-gray-700">En ligne</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-gray-700">En mouvement</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                <span className="text-gray-700">Déconnecté</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                <span className="text-gray-700">Maintenance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapModal; 