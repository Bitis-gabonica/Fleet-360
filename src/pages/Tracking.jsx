import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  RefreshCw, 
  Filter, 
  Car, 
  Activity, 
  Clock, 
  Battery, 
  Settings,
  Eye,
  EyeOff,
  Layers,
  Navigation,
  Maximize2,
  Minimize2,
  Search,
  List,
  Grid,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Wifi,
  WifiOff,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import { mockVehicles, getStatusColor, drivers } from '../utils/mockData';
import { realTimeSimulation } from '../utils/realTimeSimulation';
import { useTheme } from '../contexts/ThemeContext';

const Tracking = () => {
  const { isDarkMode } = useTheme();
  const [mapContainer, setMapContainer] = useState(null);
  const [map, setMap] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(2000);
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'list'
  const [activeFilters, setActiveFilters] = useState({
    'En ligne': true,
    'En mouvement': true,
    'Déconnecté': true,
    'Maintenance': true
  });
  const [mapStyle, setMapStyle] = useState(isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11');
  const [markers, setMarkers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [intervalOptions] = useState([
    { value: 1000, label: '1 sec' },
    { value: 2000, label: '2 sec' },
    { value: 5000, label: '5 sec' },
    { value: 10000, label: '10 sec' }
  ]);

  const mapStyles = [
    { id: 'mapbox://styles/mapbox/light-v11', name: 'Clair', icon: '☀️' },
    { id: 'mapbox://styles/mapbox/dark-v11', name: 'Sombre', icon: '🌙' },
    { id: 'mapbox://styles/mapbox/satellite-v9', name: 'Satellite', icon: '🛰️' },
    { id: 'mapbox://styles/mapbox/streets-v12', name: 'Rues', icon: '🗺️' }
  ];

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vehicle.emplacement.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilters[vehicle.statut];
    return matchesSearch && matchesFilter;
  });

  // Initialize simulation once
  useEffect(() => {
    if (!realTimeSimulation.isRunning) {
      realTimeSimulation.initializeVehicles(mockVehicles);
      setVehicles(realTimeSimulation.getVehicles());
      
      const handleVehicleUpdate = (updatedVehicles) => {
        setVehicles(updatedVehicles);
      };
      
      realTimeSimulation.addListener(handleVehicleUpdate);
      
      return () => {
        realTimeSimulation.removeListener(handleVehicleUpdate);
      };
    }
  }, []); // Vide pour n'exécuter qu'une seule fois

  // Update map style when theme changes
  useEffect(() => {
    const newStyle = isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11';
    setMapStyle(newStyle);
    if (map && map.loaded()) {
      map.setStyle(newStyle);
    }
  }, [isDarkMode, map]);

  // Initialize map
  useEffect(() => {
    if (viewMode === 'map' && mapContainer && !map) {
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

    // Cleanup when switching to list view
    if (viewMode === 'list' && map) {
      markers.forEach(marker => {
        try {
          marker.remove();
        } catch (error) {
          console.warn('Error removing marker:', error);
        }
      });
      setMarkers([]);
      try {
        map.remove();
      } catch (error) {
        console.warn('Error removing map:', error);
      }
      setMap(null);
    }

    return () => {
      if (map && viewMode !== 'map') {
        markers.forEach(marker => {
          try {
            marker.remove();
          } catch (error) {
            console.warn('Error removing marker:', error);
          }
        });
        try {
          map.remove();
        } catch (error) {
          console.warn('Error removing map:', error);
        }
      }
    };
  }, [viewMode, mapContainer, mapStyle]);

  // Create custom vehicle marker
  const createVehicleMarker = (vehicle) => {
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

  // Update markers when filters change
  useEffect(() => {
    if (map && map.loaded()) {
      // Clear existing markers
      markers.forEach(marker => {
        try {
          marker.remove();
        } catch (error) {
          console.warn('Error removing marker:', error);
        }
      });
      const newMarkers = [];

      // Add filtered vehicles
      filteredVehicles.forEach(vehicle => {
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
  }, [map, filteredVehicles]);



  const handleFilterToggle = (status) => {
    setActiveFilters(prev => ({
      ...prev,
      [status]: !prev[status]
    }));
  };

  const handleStyleChange = (style) => {
    if (map) {
      map.setStyle(style);
      setMapStyle(style);
    }
  };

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

  const StatusIcon = ({ status }) => {
    switch(status) {
      case 'En ligne':
        return <Wifi className="h-4 w-4 text-green-500" />;
      case 'En mouvement':
        return <Activity className="h-4 w-4 text-blue-500" />;
      case 'Déconnecté':
        return <WifiOff className="h-4 w-4 text-red-500" />;
      case 'Maintenance':
        return <Settings className="h-4 w-4 text-yellow-500" />;
      default:
        return <Car className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`px-4 sm:px-6 lg:px-8 py-6 ${isFullscreen ? 'fixed inset-0 z-50 bg-white' : ''}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Suivi en Temps Réel</h1>
            <p className="text-gray-600 mt-1">
              Surveillance et géolocalisation de votre flotte
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un véhicule..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('map')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'map' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <MapPin className="h-4 w-4 mr-1.5" />
                Carte
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <List className="h-4 w-4 mr-1.5" />
                Liste
              </button>
            </div>

            {/* Simulation controls */}
            <div className="flex items-center space-x-1 bg-gray-50 rounded-lg p-1">
              <button
                onClick={toggleSimulation}
                className={`p-1 rounded transition-colors ${
                  simulationRunning ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                }`}
                title={simulationRunning ? 'Arrêter simulation' : 'Démarrer simulation'}
              >
                {simulationRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                onClick={resetSimulation}
                className="p-1 rounded bg-orange-100 text-orange-600 hover:bg-orange-200"
                title="Réinitialiser"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <select
                value={refreshInterval}
                onChange={(e) => changeInterval(Number(e.target.value))}
                className="text-xs bg-white border border-gray-300 rounded px-2 py-1"
                title="Intervalle"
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

            {/* Filter */}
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
                            <StatusIcon status={status} />
                            <span className="ml-2 text-sm text-gray-700">{status}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'map' ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="relative">
              <div 
                ref={setMapContainer}
                className={`w-full ${isFullscreen ? 'h-screen' : 'h-96 lg:h-[600px]'}`}
              />
              
              {/* Map Controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <div className="bg-white rounded-lg shadow-lg p-2">
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="p-2 text-gray-600 hover:text-gray-900"
                    title={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
                  >
                    {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              
              {/* Vehicle count */}
              <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2">
                <div className="text-sm text-gray-600">
                  <span className="font-medium text-gray-900">
                    {filteredVehicles.length}
                  </span> véhicules affichés
                </div>
              </div>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Légende</h4>
                <div className="space-y-1">
                  {Object.entries(activeFilters).map(([status, isActive]) => (
                    isActive && (
                      <div key={status} className="flex items-center text-sm">
                        <div className={`w-3 h-3 rounded-full mr-2 ${
                          status === 'En ligne' ? 'bg-green-500' :
                          status === 'En mouvement' ? 'bg-blue-500' :
                          status === 'Déconnecté' ? 'bg-red-500' :
                          'bg-yellow-500'
                        }`}></div>
                        <span className="text-gray-700">{status}</span>
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map((vehicle) => (
                  <div key={vehicle.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Car className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{vehicle.name}</h3>
                          <p className="text-sm text-gray-600">IMEI: {vehicle.imei || 'N/A'}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <StatusIcon status={vehicle.statut} />
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          vehicle.statut === 'En ligne' ? 'bg-green-100 text-green-800' :
                          vehicle.statut === 'En mouvement' ? 'bg-blue-100 text-blue-800' :
                          vehicle.statut === 'Déconnecté' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {vehicle.statut}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span className="truncate">{vehicle.emplacement}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-gray-600">
                          <Activity className="h-4 w-4 mr-1" />
                          {vehicle.vitesse}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Battery className="h-4 w-4 mr-1" />
                          {vehicle.energie}
                        </div>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        Dernière mise à jour: {new Date().toLocaleTimeString('fr-FR')}
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => {
                          setSelectedVehicle(vehicle);
                          setViewMode('map');
                        }}
                        className="w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                      >
                        Voir sur la carte
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredVehicles.length === 0 && (
                <div className="text-center py-12">
                  <Car className="mx-auto h-12 w-12 text-gray-300" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun véhicule trouvé</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Essayez de modifier vos critères de recherche ou de filtre
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tracking; 