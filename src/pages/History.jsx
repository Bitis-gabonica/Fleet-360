import React, { useState, useEffect } from 'react';
import { 
  History as HistoryIcon, 
  Calendar, 
  Car, 
  MapPin, 
  Clock, 
  Activity, 
  Gauge, 
  Route, 
  Search, 
  Filter, 
  Download,
  Play,
  Pause,
  RotateCcw,
  Navigation,
  Fuel,
  Timer,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Eye,
  Maximize2,
  Minimize2,
  ChevronDown,
  ChevronRight,
  BarChart3,
  Zap,
  Truck
} from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import { useTheme } from '../contexts/ThemeContext';
import { mockVehicles } from '../utils/mockData';

const History = () => {
  const { isDarkMode } = useTheme();
  const [mapContainer, setMapContainer] = useState(null);
  const [map, setMap] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [dateRange, setDateRange] = useState('today');
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [tripRoute, setTripRoute] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDetails, setShowDetails] = useState(true);
  const [mapStyle, setMapStyle] = useState(isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11');
  const [animationPlaying, setAnimationPlaying] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
  const [dateRangeDropdownOpen, setDateRangeDropdownOpen] = useState(false);

  // Mock data for trips
  const mockTrips = [
    {
      id: 1,
      vehicleId: 'SN-001-AA',
      date: '2024-01-15',
      startTime: '08:30',
      endTime: '12:45',
      startLocation: 'Dakar - Plateau',
      endLocation: 'Rufisque - Zone Industrielle',
      distance: 32.5,
      duration: '4h 15min',
      maxSpeed: 85,
      avgSpeed: 42,
      fuelConsumption: 4.2,
      stops: 3,
      route: [
        [-17.4441, 14.7167], // Dakar
        [-17.4351, 14.7098], 
        [-17.4201, 14.6987],
        [-17.4098, 14.6876],
        [-17.3951, 14.6754],
        [-17.3821, 14.6632],
        [-17.2698, 14.7109] // Rufisque
      ]
    },
    {
      id: 2,
      vehicleId: 'SN-002-BB',
      date: '2024-01-15',
      startTime: '14:00',
      endTime: '17:30',
      startLocation: 'Dakar - Medina',
      endLocation: 'Thiès - Centre Ville',
      distance: 68.7,
      duration: '3h 30min',
      maxSpeed: 95,
      avgSpeed: 58,
      fuelConsumption: 7.8,
      stops: 2,
      route: [
        [-17.4441, 14.7167], // Dakar
        [-17.4200, 14.7300],
        [-17.3800, 14.7500],
        [-17.3200, 14.7800],
        [-17.2500, 14.8200],
        [-17.1800, 14.8600],
        [-16.9200, 14.7900] // Thiès
      ]
    },
    {
      id: 3,
      vehicleId: 'SN-003-CC',
      date: '2024-01-15',
      startTime: '09:15',
      endTime: '11:30',
      startLocation: 'Dakar - Liberté 6',
      endLocation: 'Parcelles Assainies',
      distance: 18.2,
      duration: '2h 15min',
      maxSpeed: 65,
      avgSpeed: 35,
      fuelConsumption: 2.1,
      stops: 4,
      route: [
        [-17.4441, 14.7167], // Dakar
        [-17.4500, 14.7300],
        [-17.4600, 14.7500],
        [-17.4700, 14.7700],
        [-17.4800, 14.7900] // Parcelles
      ]
    }
  ];

  // Date range options
  const dateRanges = [
    { value: 'today', label: "Aujourd'hui", icon: Clock },
    { value: 'yesterday', label: 'Hier', icon: HistoryIcon },
    { value: 'week', label: 'Cette semaine', icon: Calendar },
    { value: 'month', label: 'Ce mois', icon: BarChart3 },
    { value: 'custom', label: 'Personnalisé', icon: Filter }
  ];

  // Vehicle options
  const vehicleOptions = [
    { value: '', label: 'Tous les véhicules', icon: Car },
    ...mockVehicles.map(vehicle => ({
      value: vehicle.plaque,
      label: `${vehicle.plaque} - ${vehicle.modele}`,
      icon: Truck
    }))
  ];

  // Initialize map
  useEffect(() => {
    if (mapContainer && !map) {
      mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M29iazA2Z2gycXA4N2pmbDZka3EifQ.rJcFIG214AriISLbB6B5aw';
      
      const mapInstance = new mapboxgl.Map({
        container: mapContainer,
        style: mapStyle,
        center: [-17.4441, 14.7167], // Dakar
        zoom: 10
      });

      mapInstance.on('load', () => {
        mapInstance.addControl(new mapboxgl.NavigationControl(), 'top-right');
        mapInstance.addControl(new mapboxgl.FullscreenControl(), 'top-right');
        mapInstance.addControl(new mapboxgl.ScaleControl(), 'bottom-right');
      });

      setMap(mapInstance);
    }
  }, [mapContainer, mapStyle]);

  // Update map style based on theme
  useEffect(() => {
    const newStyle = isDarkMode ? 'mapbox://styles/mapbox/dark-v11' : 'mapbox://styles/mapbox/light-v11';
    setMapStyle(newStyle);
    if (map) {
      map.setStyle(newStyle);
    }
  }, [isDarkMode, map]);

  // Filter trips based on selection
  useEffect(() => {
    let filteredTrips = mockTrips;
    
    if (selectedVehicle) {
      filteredTrips = filteredTrips.filter(trip => trip.vehicleId === selectedVehicle);
    }
    
    if (searchTerm) {
      filteredTrips = filteredTrips.filter(trip => 
        trip.startLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.endLocation.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setTrips(filteredTrips);
  }, [selectedVehicle, selectedDate, searchTerm]);

  // Display trip route on map
  const displayTripRoute = (trip) => {
    if (!map || !trip.route) return;

    // Clear existing route
    if (map.getLayer('route')) {
      map.removeLayer('route');
    }
    if (map.getSource('route')) {
      map.removeSource('route');
    }

    // Add route to map
    map.addSource('route', {
      type: 'geojson',
      data: {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: trip.route
        }
      }
    });

    map.addLayer({
      id: 'route',
      type: 'line',
      source: 'route',
      layout: {
        'line-join': 'round',
        'line-cap': 'round'
      },
      paint: {
        'line-color': '#3b82f6',
        'line-width': 4
      }
    });

    // Add markers for start and end points
    new mapboxgl.Marker({ color: '#10b981' })
      .setLngLat(trip.route[0])
      .setPopup(new mapboxgl.Popup().setHTML(`
        <div class="p-2">
          <h4 class="font-semibold">Départ</h4>
          <p class="text-sm">${trip.startLocation}</p>
          <p class="text-xs text-gray-600">${trip.startTime}</p>
        </div>
      `))
      .addTo(map);

    new mapboxgl.Marker({ color: '#ef4444' })
      .setLngLat(trip.route[trip.route.length - 1])
      .setPopup(new mapboxgl.Popup().setHTML(`
        <div class="p-2">
          <h4 class="font-semibold">Arrivée</h4>
          <p class="text-sm">${trip.endLocation}</p>
          <p class="text-xs text-gray-600">${trip.endTime}</p>
        </div>
      `))
      .addTo(map);

    // Fit map to route
    const bounds = new mapboxgl.LngLatBounds();
    trip.route.forEach(coord => bounds.extend(coord));
    map.fitBounds(bounds, { padding: 50 });

    setSelectedTrip(trip);
  };

  // Animate route playback
  const playRouteAnimation = () => {
    if (!selectedTrip || !map) return;

    setAnimationPlaying(true);
    setCurrentPosition(0);

    // Animation logic would go here
    setTimeout(() => setAnimationPlaying(false), 3000);
  };

  // Modern Dropdown Component
  const ModernDropdown = ({ 
    label, 
    value, 
    options, 
    onChange, 
    placeholder, 
    icon: Icon,
    isOpen, 
    setIsOpen 
  }) => (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
        >
          <div className="flex items-center space-x-3">
            {Icon && <Icon className="h-5 w-5 text-gray-400 dark:text-gray-500" />}
            <span className={`text-sm ${value ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
              {value ? options.find(opt => opt.value === value)?.label || value : placeholder}
            </span>
          </div>
          <ChevronDown className={`h-5 w-5 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            ></div>
            <div className="absolute z-20 w-full mt-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl shadow-lg max-h-60 overflow-auto">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-150 ${
                    value === option.value 
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-300' 
                      : 'text-gray-900 dark:text-white'
                  }`}
                >
                  {option.icon && <option.icon className="h-4 w-4" />}
                  <span className="text-sm">{option.label}</span>
                  {value === option.value && (
                    <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );

  const TripCard = ({ trip }) => (
    <div 
      className={`bg-white dark:bg-gray-800 rounded-xl p-5 border cursor-pointer transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02] ${
        selectedTrip?.id === trip.id 
          ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-lg scale-[1.02]' 
          : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm'
      }`}
      onClick={() => displayTripRoute(trip)}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-lg ring-2 ring-blue-200 dark:ring-blue-800"></div>
          <span className="font-semibold text-gray-900 dark:text-white">{trip.vehicleId}</span>
        </div>
        <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg">{trip.date}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Départ</div>
          <div className="text-sm font-medium text-gray-900 dark:text-white">{trip.startLocation}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{trip.startTime}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Arrivée</div>
          <div className="text-sm font-medium text-gray-900 dark:text-white">{trip.endLocation}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{trip.endTime}</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 text-center">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-3 border border-blue-200 dark:border-blue-800">
          <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">Distance</div>
          <div className="text-sm font-bold text-blue-900 dark:text-blue-300">{trip.distance} km</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-3 border border-green-200 dark:border-green-800">
          <div className="text-xs text-green-600 dark:text-green-400 font-medium">Durée</div>
          <div className="text-sm font-bold text-green-900 dark:text-green-300">{trip.duration}</div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-3 border border-orange-200 dark:border-orange-800">
          <div className="text-xs text-orange-600 dark:text-orange-400 font-medium">Vitesse Max</div>
          <div className="text-sm font-bold text-orange-900 dark:text-orange-300">{trip.maxSpeed} km/h</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-3 border border-purple-200 dark:border-purple-800">
          <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">Arrêts</div>
          <div className="text-sm font-bold text-purple-900 dark:text-purple-300">{trip.stops}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className={`px-4 sm:px-6 lg:px-8 py-6 ${isFullscreen ? 'fixed inset-0 z-50 bg-gray-50 dark:bg-gray-900' : ''}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Historique des Trajets</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Consultez et analysez l'historique des déplacements de votre flotte
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200">
              <Download className="h-4 w-4 mr-2" />
              Exporter
            </button>
            <button className="flex items-center px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transform hover:scale-105 transition-all duration-200">
              <Filter className="h-4 w-4 mr-2" />
              Filtres
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Vehicle Selection */}
          <ModernDropdown
            label="Véhicule"
            value={selectedVehicle}
            options={vehicleOptions}
            onChange={setSelectedVehicle}
            placeholder="Sélectionner un véhicule"
            icon={Car}
            isOpen={vehicleDropdownOpen}
            setIsOpen={setVehicleDropdownOpen}
          />

          {/* Date Range */}
          <ModernDropdown
            label="Période"
            value={dateRange}
            options={dateRanges}
            onChange={setDateRange}
            placeholder="Choisir une période"
            icon={Calendar}
            isOpen={dateRangeDropdownOpen}
            setIsOpen={setDateRangeDropdownOpen}
          />

          {/* Specific Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date spécifique
            </label>
            <div className="relative">
              <Calendar className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-200"
              />
            </div>
          </div>

          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Rechercher
            </label>
            <div className="relative">
              <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Lieu de départ ou destination..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Trips List */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Trajets ({trips.length})
                </h3>
              </div>
              
              <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
                {trips.length > 0 ? (
                  trips.map(trip => (
                    <TripCard key={trip.id} trip={trip} />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <HistoryIcon className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">
                      Aucun trajet trouvé pour les critères sélectionnés
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Map and Details */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              
              {/* Map */}
              <div className="relative">
                <div 
                  ref={setMapContainer}
                  className={`w-full ${isFullscreen ? 'h-screen' : 'h-64 lg:h-96'}`}
                />
                
                {/* Map Controls */}
                <div className="absolute top-4 left-4 space-y-3">
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transform hover:scale-110 transition-all duration-200 border border-gray-200 dark:border-gray-700"
                    title={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
                  >
                    {isFullscreen ? <Minimize2 className="h-5 w-5 text-gray-700 dark:text-gray-300" /> : <Maximize2 className="h-5 w-5 text-gray-700 dark:text-gray-300" />}
                  </button>
                  
                  {selectedTrip && (
                    <button
                      onClick={playRouteAnimation}
                      disabled={animationPlaying}
                      className="p-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-110 transition-all duration-200 disabled:opacity-50 disabled:transform-none"
                      title="Animer le trajet"
                    >
                      {animationPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </button>
                  )}
                </div>
                
                {!selectedTrip && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-800 bg-opacity-90">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        Sélectionnez un trajet pour voir son parcours
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Trip Details */}
              {selectedTrip && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                      Détails du trajet - {selectedTrip.vehicleId}
                    </h3>
                    <button
                      onClick={() => setShowDetails(!showDetails)}
                      className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                    >
                      {showDetails ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                    </button>
                  </div>

                  {showDetails && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-blue-500 rounded-lg">
                            <Route className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-blue-900 dark:text-blue-300">Distance</span>
                        </div>
                        <div className="text-xl font-bold text-blue-900 dark:text-blue-100">
                          {selectedTrip.distance} km
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-green-500 rounded-lg">
                            <Timer className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-green-900 dark:text-green-300">Durée</span>
                        </div>
                        <div className="text-xl font-bold text-green-900 dark:text-green-100">
                          {selectedTrip.duration}
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl p-4 border border-red-200 dark:border-red-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-red-500 rounded-lg">
                            <Zap className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-red-900 dark:text-red-300">Vitesse Max</span>
                        </div>
                        <div className="text-xl font-bold text-red-900 dark:text-red-100">
                          {selectedTrip.maxSpeed} km/h
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-purple-500 rounded-lg">
                            <Activity className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-purple-900 dark:text-purple-300">Vitesse Moy</span>
                        </div>
                        <div className="text-xl font-bold text-purple-900 dark:text-purple-100">
                          {selectedTrip.avgSpeed} km/h
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-4 border border-orange-200 dark:border-orange-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-orange-500 rounded-lg">
                            <Fuel className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-orange-900 dark:text-orange-300">Consommation</span>
                        </div>
                        <div className="text-xl font-bold text-orange-900 dark:text-orange-100">
                          {selectedTrip.fuelConsumption} L
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-yellow-500 rounded-lg">
                            <MapPin className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-yellow-900 dark:text-yellow-200">Arrêts</span>
                        </div>
                        <div className="text-xl font-bold text-yellow-900 dark:text-yellow-100">
                          {selectedTrip.stops}
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 rounded-xl p-4 border border-indigo-200 dark:border-indigo-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-indigo-500 rounded-lg">
                            <Clock className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-indigo-900 dark:text-indigo-300">Heure Départ</span>
                        </div>
                        <div className="text-xl font-bold text-indigo-900 dark:text-indigo-100">
                          {selectedTrip.startTime}
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800">
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="p-2 bg-emerald-500 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-medium text-emerald-900 dark:text-emerald-300">Heure Arrivée</span>
                        </div>
                        <div className="text-xl font-bold text-emerald-900 dark:text-emerald-100">
                          {selectedTrip.endTime}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History; 