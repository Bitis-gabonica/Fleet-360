    import React, { useState, useEffect } from 'react';
    import {
      AlertTriangle,
      Calendar,
      Car,
      MapPin,
      Clock,
      Zap,
      Shield,
      Search,
      Filter,
      Download,
      Eye,
      EyeOff,
      ChevronDown,
      CheckCircle,
      XCircle,
      Truck,
      Gauge,
      Timer,
      Navigation,
      Fuel,
      Users,
      TrendingUp,
      TrendingDown,
      BarChart3,
      Activity,
      AlertCircle,
      Info,
      X,
      Bell,
      BellRing,
      Volume2,
      VolumeX,
      Settings,
      Archive,
      Trash2,
      MoreHorizontal
    } from 'lucide-react';
    import { useTheme } from '../contexts/ThemeContext';
    import { mockVehicles } from '../utils/mockData';

    const Alerts = () => {
      const { isDarkMode } = useTheme();
      const [selectedVehicle, setSelectedVehicle] = useState('');
      const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
      const [dateRange, setDateRange] = useState('today');
      const [selectedAlertType, setSelectedAlertType] = useState('');
      const [selectedSeverity, setSelectedSeverity] = useState('');
      const [searchTerm, setSearchTerm] = useState('');
      const [alerts, setAlerts] = useState([]);
      const [filteredAlerts, setFilteredAlerts] = useState([]);
      const [viewMode, setViewMode] = useState('list'); // 'list' or 'cards'
      const [showResolved, setShowResolved] = useState(false);
      const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
      const [alertTypeDropdownOpen, setAlertTypeDropdownOpen] = useState(false);
      const [severityDropdownOpen, setSeverityDropdownOpen] = useState(false);
      const [dateRangeDropdownOpen, setDateRangeDropdownOpen] = useState(false);

      // Alert types configuration
      const alertTypes = [
        {
          value: '',
          label: 'Tous les types',
          icon: AlertTriangle,
          color: 'gray'
        },
        {
          value: 'speeding',
          label: 'Excès de vitesse',
          icon: Gauge,
          color: 'red',
          description: 'Dépassement de la limite autorisée'
        },
        {
          value: 'geofence',
          label: 'Sortie de zone',
          icon: MapPin,
          color: 'orange',
          description: 'Véhicule sorti de la zone autorisée'
        },
        {
          value: 'maintenance',
          label: 'Maintenance requise',
          icon: Settings,
          color: 'yellow',
          description: 'Maintenance préventive nécessaire'
        },
        {
          value: 'fuel',
          label: 'Carburant faible',
          icon: Fuel,
          color: 'amber',
          description: 'Niveau de carburant critique'
        },
        {
          value: 'unauthorized',
          label: 'Utilisation non autorisée',
          icon: Shield,
          color: 'purple',
          description: 'Démarrage hors heures autorisées'
        },
        {
          value: 'accident',
          label: 'Incident/Accident',
          icon: AlertCircle,
          color: 'red',
          description: 'Choc ou freinage d\'urgence détecté'
        },
        {
          value: 'battery',
          label: 'Batterie faible',
          icon: Activity,
          color: 'blue',
          description: 'Niveau de batterie GPS critique'
        },
        {
          value: 'driver',
          label: 'Conduite dangereuse',
          icon: TrendingUp,
          color: 'red',
          description: 'Comportement de conduite à risque'
        }
      ];

      // Severity levels
      const severityLevels = [
        { value: '', label: 'Toutes les priorités', icon: BarChart3, color: 'gray' },
        { value: 'critical', label: 'Critique', icon: AlertCircle, color: 'red' },
        { value: 'high', label: 'Élevée', icon: TrendingUp, color: 'orange' },
        { value: 'medium', label: 'Moyenne', icon: Info, color: 'yellow' },
        { value: 'low', label: 'Faible', icon: CheckCircle, color: 'green' }
      ];

      // Date range options
      const dateRanges = [
        { value: 'today', label: "Aujourd'hui", icon: Clock },
        { value: 'yesterday', label: 'Hier', icon: Calendar },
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

      // Mock alerts data
      const mockAlerts = [
        {
          id: 1,
          vehicleId: 'SN-001-AA',
          vehicleName: 'Mercedes Sprinter',
          type: 'speeding',
          severity: 'high',
          title: 'Excès de vitesse détecté',
          description: 'Vitesse de 85 km/h dans une zone limitée à 50 km/h',
          location: 'Avenue Bourguiba, Dakar',
          timestamp: '2024-01-15T14:32:00',
          resolved: false,
          value: '85 km/h',
          limit: '50 km/h',
          duration: '2 min',
          driver: 'Mamadou Diallo'
        },
        {
          id: 2,
          vehicleId: 'SN-002-BB',
          vehicleName: 'Ford Transit',
          type: 'geofence',
          severity: 'critical',
          title: 'Sortie de zone autorisée',
          description: 'Véhicule sorti de la zone de livraison autorisée',
          location: 'Route de Rufisque',
          timestamp: '2024-01-15T13:15:00',
          resolved: false,
          value: '2.3 km',
          limit: 'Zone Centre-Ville',
          duration: '45 min',
          driver: 'Ibrahima Sarr'
        },
        {
          id: 3,
          vehicleId: 'SN-003-CC',
          vehicleName: 'Renault Master',
          type: 'fuel',
          severity: 'medium',
          title: 'Niveau de carburant faible',
          description: 'Réservoir à moins de 15% de sa capacité',
          location: 'Parcelles Assainies',
          timestamp: '2024-01-15T12:45:00',
          resolved: true,
          value: '12%',
          limit: '15%',
          duration: 'Instantané',
          driver: 'Ousmane Ba'
        },
        {
          id: 4,
          vehicleId: 'SN-001-AA',
          vehicleName: 'Mercedes Sprinter',
          type: 'maintenance',
          severity: 'low',
          title: 'Maintenance préventive due',
          description: 'Entretien des 10,000 km atteint',
          location: 'Garage principal',
          timestamp: '2024-01-15T09:00:00',
          resolved: false,
          value: '10,247 km',
          limit: '10,000 km',
          duration: 'N/A',
          driver: 'Mamadou Diallo'
        },
        {
          id: 5,
          vehicleId: 'SN-004-DD',
          vehicleName: 'Peugeot Boxer',
          type: 'unauthorized',
          severity: 'high',
          title: 'Démarrage non autorisé',
          description: 'Véhicule démarré en dehors des heures de service',
          location: 'Médina, Dakar',
          timestamp: '2024-01-14T23:30:00',
          resolved: true,
          value: '23h30',
          limit: '06h00-20h00',
          duration: '30 min',
          driver: 'Non identifié'
        },
        {
          id: 6,
          vehicleId: 'SN-002-BB',
          vehicleName: 'Ford Transit',
          type: 'driver',
          severity: 'critical',
          title: 'Conduite agressive',
          description: 'Freinages et accélérations brusques répétés',
          location: 'Autoroute Dakar-Thiès',
          timestamp: '2024-01-14T16:20:00',
          resolved: false,
          value: '8 incidents',
          limit: '2 incidents/h',
          duration: '1h 15min',
          driver: 'Ibrahima Sarr'
        }
      ];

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
                      <div className="flex-1">
                        <span className="text-sm font-medium">{option.label}</span>
                        {option.description && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{option.description}</p>
                        )}
                      </div>
                      {value === option.value && (
                        <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      );

      // Get alert configuration
      const getAlertConfig = (type) => {
        return alertTypes.find(t => t.value === type) || alertTypes[0];
      };

      // Get severity configuration
      const getSeverityConfig = (severity) => {
        return severityLevels.find(s => s.value === severity) || severityLevels[0];
      };

      // Get severity badge styles
      const getSeverityBadge = (severity) => {
        const config = getSeverityConfig(severity);
        const colorClasses = {
          red: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800',
          orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800',
          yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
          green: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800',
          gray: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-600'
        };

        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium border ${colorClasses[config.color]}`}>
            <config.icon className="h-3 w-3 mr-1" />
            {config.label}
          </span>
        );
      };

      // Get alert type badge
      const getAlertTypeBadge = (type) => {
        const config = getAlertConfig(type);
        const colorClasses = {
          red: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800',
          orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800',
          yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800',
          amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
          purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
          blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
          green: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800',
          gray: 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600'
        };

        return (
          <span className={`inline-flex items-center px-3 py-1 rounded-xl text-sm font-medium border ${colorClasses[config.color]}`}>
            <config.icon className="h-4 w-4 mr-2" />
            {config.label}
          </span>
        );
      };

      // Format timestamp
      const formatTimestamp = (timestamp) => {
        const date = new Date(timestamp);
        return {
          date: date.toLocaleDateString('fr-FR'),
          time: date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        };
      };

      // Filter alerts
      useEffect(() => {
        let filtered = mockAlerts;

        if (selectedVehicle) {
          filtered = filtered.filter(alert => alert.vehicleId === selectedVehicle);
        }

        if (selectedAlertType) {
          filtered = filtered.filter(alert => alert.type === selectedAlertType);
        }

        if (selectedSeverity) {
          filtered = filtered.filter(alert => alert.severity === selectedSeverity);
        }

        if (!showResolved) {
          filtered = filtered.filter(alert => !alert.resolved);
        }

        if (searchTerm) {
          filtered = filtered.filter(alert =>
            alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            alert.driver.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }

        setFilteredAlerts(filtered);
      }, [selectedVehicle, selectedAlertType, selectedSeverity, showResolved, searchTerm]);

      // Alert Card Component
      const AlertCard = ({ alert }) => {
        const alertConfig = getAlertConfig(alert.type);
        const severityConfig = getSeverityConfig(alert.severity);
        const timestamp = formatTimestamp(alert.timestamp);

        return (
          <div className={`bg-white dark:bg-gray-800 rounded-xl p-6 border transition-all duration-300 hover:shadow-lg ${
            alert.resolved 
              ? 'border-gray-200 dark:border-gray-700 opacity-75' 
              : `border-${severityConfig.color}-200 dark:border-${severityConfig.color}-800 shadow-sm`
          }`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-${alertConfig.color}-100 dark:bg-${alertConfig.color}-900/30`}>
                  <alertConfig.icon className={`h-5 w-5 text-${alertConfig.color}-600 dark:text-${alertConfig.color}-400`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{alert.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{alert.vehicleId} - {alert.vehicleName}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getSeverityBadge(alert.severity)}
                {alert.resolved && (
                  <span className="inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Résolu
                  </span>
                )}
              </div>
            </div>

            <p className="text-gray-700 dark:text-gray-300 mb-4">{alert.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Valeur détectée</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{alert.value}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Limite autorisée</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{alert.limit}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Durée</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{alert.duration}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Chauffeur</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{alert.driver}</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{alert.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{timestamp.date} à {timestamp.time}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        );
      };

      return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <div className="px-4 sm:px-6 lg:px-8 py-6">

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Alertes et Notifications</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Surveillez et gérez les alertes de votre flotte en temps réel
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => setShowResolved(!showResolved)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      showResolved 
                        ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {showResolved ? <Eye className="h-4 w-4 mr-2" /> : <EyeOff className="h-4 w-4 mr-2" />}
                    {showResolved ? 'Toutes' : 'Non résolues'}
                  </button>
                </div>

                <button className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200">
                  <Download className="h-4 w-4 mr-2" />
                  Exporter
                </button>
                <button className="flex items-center px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transform hover:scale-105 transition-all duration-200">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtres avancés
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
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

              {/* Alert Type */}
              <ModernDropdown
                label="Type d'alerte"
                value={selectedAlertType}
                options={alertTypes}
                onChange={setSelectedAlertType}
                placeholder="Choisir un type"
                icon={AlertTriangle}
                isOpen={alertTypeDropdownOpen}
                setIsOpen={setAlertTypeDropdownOpen}
              />

              {/* Severity */}
              <ModernDropdown
                label="Priorité"
                value={selectedSeverity}
                options={severityLevels}
                onChange={setSelectedSeverity}
                placeholder="Choisir la priorité"
                icon={BarChart3}
                isOpen={severityDropdownOpen}
                setIsOpen={setSeverityDropdownOpen}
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

              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Rechercher
                </label>
                <div className="relative">
                  <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Rechercher dans les alertes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200"
                  />
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">Alertes critiques</p>
                    <p className="text-2xl font-bold text-red-900 dark:text-red-100">
                      {filteredAlerts.filter(a => a.severity === 'critical' && !a.resolved).length}
                    </p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-6 border border-orange-200 dark:border-orange-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Priorité élevée</p>
                    <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                      {filteredAlerts.filter(a => a.severity === 'high' && !a.resolved).length}
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total alertes</p>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                      {filteredAlerts.length}
                    </p>
                  </div>
                  <Bell className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">Résolues</p>
                    <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                      {filteredAlerts.filter(a => a.resolved).length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </div>

            {/* Alerts List */}
            <div className="space-y-6">
              {filteredAlerts.length > 0 ? (
                filteredAlerts.map(alert => (
                  <AlertCard key={alert.id} alert={alert} />
                ))
              ) : (
                <div className="text-center py-12">
                  <AlertTriangle className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Aucune alerte trouvée</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Aucune alerte ne correspond aux critères sélectionnés
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    };

    export default Alerts;