import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Power, 
  PowerOff, 
  Lock, 
  Unlock, 
  Shield, 
  ShieldOff, 
  MapPin, 
  Gauge, 
  Car, 
  Clock, 
  User, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Eye, 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  Zap, 
  Battery, 
  Fuel, 
  Thermometer, 
  Volume2, 
  VolumeX, 
  Navigation, 
  Settings, 
  History, 
  Send, 
  Loader, 
  Check, 
  X, 
  Info, 
  ExternalLink, 
  MoreHorizontal, 
  ChevronDown, 
  ChevronRight, 
  Activity, 
  Wifi, 
  WifiOff, 
  Signal, 
  Bluetooth, 
  Key, 
  Truck, 
  Timer, 
  Play, 
  Pause, 
  RotateCcw, 
  PhoneCall, 
  MessageSquare, 
  Mail, 
  Bell, 
  Calendar, 
  Archive, 
  Trash2, 
  Copy, 
  Share2
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { mockVehiclesList } from '../utils/mockData';
import ConfirmationModal from '../components/ConfirmationModal';

const RemoteControl = () => {
  const { isDarkMode } = useTheme();
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [commandHistory, setCommandHistory] = useState([]);
  const [vehicleStatuses, setVehicleStatuses] = useState({});
  const [pendingCommands, setPendingCommands] = useState({});
  const [confirmationModal, setConfirmationModal] = useState(null);
  const [securityCode, setSecurityCode] = useState('');
  const [showSecurityPrompt, setShowSecurityPrompt] = useState(false);
  const [currentCommand, setCurrentCommand] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState({});
  const [selectedTab, setSelectedTab] = useState('control'); // 'control' or 'history'
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);

  // Commandes disponibles
  const commandTypes = {
    'engine_stop': {
      label: 'Arrêt Moteur',
      icon: PowerOff,
      color: 'red',
      requiresAuth: true,
      critical: true,
      description: 'Coupe immédiatement le moteur du véhicule'
    },
    'engine_start': {
      label: 'Démarrage Moteur',
      icon: Power,
      color: 'green',
      requiresAuth: true,
      critical: true,
      description: 'Démarre le moteur à distance'
    },
    'doors_lock': {
      label: 'Verrouiller Portes',
      icon: Lock,
      color: 'blue',
      requiresAuth: false,
      critical: false,
      description: 'Verrouille toutes les portes du véhicule'
    },
    'doors_unlock': {
      label: 'Déverrouiller Portes',
      icon: Unlock,
      color: 'orange',
      requiresAuth: true,
      critical: false,
      description: 'Déverrouille toutes les portes du véhicule'
    },
    'alarm_on': {
      label: 'Activer Alarme',
      icon: Shield,
      color: 'purple',
      requiresAuth: false,
      critical: false,
      description: 'Active le système d\'alarme'
    },
    'alarm_off': {
      label: 'Désactiver Alarme',
      icon: ShieldOff,
      color: 'gray',
      requiresAuth: true,
      critical: false,
      description: 'Désactive le système d\'alarme'
    },
    'horn_flash': {
      label: 'Klaxon + Feux',
      icon: Volume2,
      color: 'yellow',
      requiresAuth: false,
      critical: false,
      description: 'Active klaxon et feux clignotants'
    },
    'locate': {
      label: 'Localiser',
      icon: MapPin,
      color: 'indigo',
      requiresAuth: false,
      critical: false,
      description: 'Force la mise à jour de la position'
    },
    'speed_limit': {
      label: 'Limiter Vitesse',
      icon: Gauge,
      color: 'amber',
      requiresAuth: true,
      critical: true,
      description: 'Impose une limite de vitesse'
    },
    'emergency_stop': {
      label: 'Arrêt d\'Urgence',
      icon: AlertTriangle,
      color: 'red',
      requiresAuth: true,
      critical: true,
      description: 'Arrêt d\'urgence complet du véhicule'
    }
  };

  // Statuts des véhicules
  const vehicleStatusTypes = {
    'engine': { label: 'Moteur', icon: Power },
    'doors': { label: 'Portes', icon: Lock },
    'alarm': { label: 'Alarme', icon: Shield },
    'fuel': { label: 'Carburant', icon: Fuel },
    'battery': { label: 'Batterie', icon: Battery },
    'temperature': { label: 'Température', icon: Thermometer },
    'connection': { label: 'Connexion', icon: Signal }
  };

  // Initialiser les statuts des véhicules
  useEffect(() => {
    const initialStatuses = {};
    const initialConnections = {};
    
    mockVehiclesList.forEach(vehicle => {
      initialStatuses[vehicle.plaque] = {
        engine: Math.random() > 0.5 ? 'on' : 'off',
        doors: Math.random() > 0.5 ? 'locked' : 'unlocked',
        alarm: Math.random() > 0.7 ? 'on' : 'off',
        fuel: Math.floor(Math.random() * 100),
        battery: Math.floor(Math.random() * 100),
        temperature: Math.floor(Math.random() * 40) + 15,
        lastUpdate: new Date()
      };
      
      initialConnections[vehicle.plaque] = {
        status: Math.random() > 0.1 ? 'connected' : 'disconnected',
        signalStrength: Math.floor(Math.random() * 5) + 1,
        lastPing: new Date()
      };
    });
    
    setVehicleStatuses(initialStatuses);
    setConnectionStatus(initialConnections);
  }, []);

  // Historique des commandes (données mock)
  useEffect(() => {
    const mockHistory = [
      {
        id: 1,
        vehicleId: 'DK-2589-AB',
        vehicleName: 'Toyota Hilux 2022',
        command: 'engine_stop',
        status: 'success',
        timestamp: new Date('2024-01-15T14:30:00'),
        user: 'Admin',
        responseTime: 2.3,
        details: 'Moteur arrêté avec succès'
      },
      {
        id: 2,
        vehicleId: 'DK-1234-CD',
        vehicleName: 'Nissan Navara 2021',
        command: 'doors_lock',
        status: 'success',
        timestamp: new Date('2024-01-15T14:25:00'),
        user: 'Admin',
        responseTime: 1.8,
        details: 'Portes verrouillées'
      },
      {
        id: 3,
        vehicleId: 'DK-5678-EF',
        vehicleName: 'Ford Ranger 2023',
        command: 'locate',
        status: 'failed',
        timestamp: new Date('2024-01-15T14:20:00'),
        user: 'Admin',
        responseTime: 10.0,
        details: 'Timeout - véhicule hors ligne'
      },
      {
        id: 4,
        vehicleId: 'DK-9012-GH',
        vehicleName: 'Isuzu D-Max 2020',
        command: 'horn_flash',
        status: 'success',
        timestamp: new Date('2024-01-15T14:15:00'),
        user: 'Admin',
        responseTime: 1.2,
        details: 'Klaxon et feux activés'
      },
      {
        id: 5,
        vehicleId: 'DK-3456-IJ',
        vehicleName: 'Mitsubishi L200 2022',
        command: 'speed_limit',
        status: 'pending',
        timestamp: new Date('2024-01-15T14:10:00'),
        user: 'Admin',
        responseTime: null,
        details: 'Limite de vitesse à 80 km/h'
      }
    ];
    
    setCommandHistory(mockHistory);
  }, []);

  // Filtrer les véhicules
  const filteredVehicles = mockVehiclesList.filter(vehicle => 
    !selectedVehicle || vehicle.plaque === selectedVehicle
  ).filter(vehicle => 
    !searchTerm || 
    vehicle.plaque.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.modele.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Exécuter une commande
  const executeCommand = async (vehicleId, commandType) => {
    const command = commandTypes[commandType];
    
    if (command.requiresAuth || command.critical) {
      setCurrentCommand({ vehicleId, commandType });
      setShowSecurityPrompt(true);
      return;
    }
    
    await sendCommand(vehicleId, commandType);
  };

  // Confirmer et envoyer la commande
  const confirmCommand = async () => {
    if (!currentCommand) return;
    
    // Vérifier le code de sécurité pour les commandes critiques
    if (commandTypes[currentCommand.commandType].critical && securityCode !== '1234') {
      alert('Code de sécurité incorrect');
      return;
    }
    
    setShowSecurityPrompt(false);
    setSecurityCode('');
    await sendCommand(currentCommand.vehicleId, currentCommand.commandType);
    setCurrentCommand(null);
  };

  // Envoyer la commande
  const sendCommand = async (vehicleId, commandType) => {
    // Ajouter à la liste des commandes en attente
    setPendingCommands(prev => ({
      ...prev,
      [`${vehicleId}-${commandType}`]: true
    }));

    // Simuler l'envoi de la commande
    const commandId = Date.now();
    const vehicle = mockVehiclesList.find(v => v.plaque === vehicleId);
    
    // Ajouter immédiatement à l'historique avec statut pending
    const newCommand = {
      id: commandId,
      vehicleId,
      vehicleName: vehicle?.modele || 'Inconnu',
      command: commandType,
      status: 'pending',
      timestamp: new Date(),
      user: 'Admin',
      responseTime: null,
      details: `Commande ${commandTypes[commandType].label} envoyée`
    };
    
    setCommandHistory(prev => [newCommand, ...prev]);
    
    // Simuler la réponse du véhicule
    setTimeout(() => {
      const success = Math.random() > 0.1; // 90% de succès
      const responseTime = (Math.random() * 3 + 0.5).toFixed(1);
      
      // Mettre à jour l'historique
      setCommandHistory(prev => prev.map(cmd => 
        cmd.id === commandId 
          ? {
              ...cmd,
              status: success ? 'success' : 'failed',
              responseTime: parseFloat(responseTime),
              details: success 
                ? `${commandTypes[commandType].label} exécuté avec succès`
                : `Échec de l'exécution - ${Math.random() > 0.5 ? 'Timeout' : 'Erreur véhicule'}`
            }
          : cmd
      ));
      
      // Mettre à jour le statut du véhicule si succès
      if (success) {
        setVehicleStatuses(prev => ({
          ...prev,
          [vehicleId]: {
            ...prev[vehicleId],
            [getStatusKey(commandType)]: getNewStatusValue(commandType, prev[vehicleId]),
            lastUpdate: new Date()
          }
        }));
      }
      
      // Retirer de la liste des commandes en attente
      setPendingCommands(prev => {
        const newPending = { ...prev };
        delete newPending[`${vehicleId}-${commandType}`];
        return newPending;
      });
    }, Math.random() * 3000 + 1000); // 1-4 secondes
  };

  // Obtenir la clé de statut pour la commande
  const getStatusKey = (commandType) => {
    const mapping = {
      'engine_stop': 'engine',
      'engine_start': 'engine',
      'doors_lock': 'doors',
      'doors_unlock': 'doors',
      'alarm_on': 'alarm',
      'alarm_off': 'alarm'
    };
    return mapping[commandType] || 'engine';
  };

  // Obtenir la nouvelle valeur de statut
  const getNewStatusValue = (commandType, currentStatus) => {
    const mapping = {
      'engine_stop': 'off',
      'engine_start': 'on',
      'doors_lock': 'locked',
      'doors_unlock': 'unlocked',
      'alarm_on': 'on',
      'alarm_off': 'off'
    };
    return mapping[commandType] || currentStatus;
  };

  // Obtenir le statut de connexion
  const getConnectionBadge = (vehicleId) => {
    const connection = connectionStatus[vehicleId];
    if (!connection) return null;
    
    const isConnected = connection.status === 'connected';
    const strength = connection.signalStrength || 0;
    
    return (
      <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg text-sm ${
        isConnected 
          ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' 
          : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
      }`}>
        {isConnected ? <Signal className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
        <span className="font-medium">
          {isConnected ? `Signal ${strength}/5` : 'Hors ligne'}
        </span>
      </div>
    );
  };

  // Obtenir le badge de statut
  const getStatusBadge = (key, value) => {
    const config = vehicleStatusTypes[key];
    if (!config) return null;
    
    let color = 'gray';
    let text = value;
    
    switch (key) {
      case 'engine':
        color = value === 'on' ? 'green' : 'red';
        text = value === 'on' ? 'Allumé' : 'Éteint';
        break;
      case 'doors':
        color = value === 'locked' ? 'blue' : 'orange';
        text = value === 'locked' ? 'Verrouillé' : 'Déverrouillé';
        break;
      case 'alarm':
        color = value === 'on' ? 'purple' : 'gray';
        text = value === 'on' ? 'Activé' : 'Désactivé';
        break;
      case 'fuel':
        color = value < 20 ? 'red' : value < 50 ? 'yellow' : 'green';
        text = `${value}%`;
        break;
      case 'battery':
        color = value < 20 ? 'red' : value < 50 ? 'yellow' : 'green';
        text = `${value}%`;
        break;
      case 'temperature':
        color = value > 35 ? 'red' : value > 25 ? 'yellow' : 'green';
        text = `${value}°C`;
        break;
    }
    
    const colorClasses = {
      green: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
      red: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400',
      blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400',
      orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400',
      purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400',
      yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400',
      gray: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    };
    
    return (
      <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg text-sm ${colorClasses[color]}`}>
        <config.icon className="h-4 w-4" />
        <span className="font-medium">{text}</span>
      </div>
    );
  };

  // Obtenir le badge de statut de commande
  const getCommandStatusBadge = (status) => {
    const configs = {
      'success': { color: 'green', icon: CheckCircle, text: 'Réussi' },
      'failed': { color: 'red', icon: XCircle, text: 'Échoué' },
      'pending': { color: 'yellow', icon: Loader, text: 'En cours' }
    };
    
    const config = configs[status] || configs.pending;
    const colorClasses = {
      green: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
      red: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400',
      yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium ${colorClasses[config.color]}`}>
        <config.icon className={`h-3 w-3 mr-1 ${status === 'pending' ? 'animate-spin' : ''}`} />
        {config.text}
      </span>
    );
  };

  // Composant de carte véhicule
  const VehicleCard = ({ vehicle }) => {
    const status = vehicleStatuses[vehicle.plaque] || {};
    const connection = connectionStatus[vehicle.plaque];
    const isConnected = connection?.status === 'connected';
    
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Truck className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{vehicle.plaque}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{vehicle.modele}</p>
            </div>
          </div>
          {getConnectionBadge(vehicle.plaque)}
        </div>

        {/* Statuts du véhicule */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {Object.entries(status).map(([key, value]) => {
            if (key === 'lastUpdate') return null;
            return (
              <div key={key}>
                {getStatusBadge(key, value)}
              </div>
            );
          })}
        </div>

        {/* Boutons de commande */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {/* Commandes principales */}
            <button
              onClick={() => executeCommand(vehicle.plaque, status.engine === 'on' ? 'engine_stop' : 'engine_start')}
              disabled={!isConnected || pendingCommands[`${vehicle.plaque}-${status.engine === 'on' ? 'engine_stop' : 'engine_start'}`]}
              className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                status.engine === 'on'
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50'
                  : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
              } ${!isConnected ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {pendingCommands[`${vehicle.plaque}-${status.engine === 'on' ? 'engine_stop' : 'engine_start'}`] ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {status.engine === 'on' ? <PowerOff className="h-4 w-4 mr-2" /> : <Power className="h-4 w-4 mr-2" />}
                  {status.engine === 'on' ? 'Arrêter' : 'Démarrer'}
                </>
              )}
            </button>

            <button
              onClick={() => executeCommand(vehicle.plaque, status.doors === 'locked' ? 'doors_unlock' : 'doors_lock')}
              disabled={!isConnected || pendingCommands[`${vehicle.plaque}-${status.doors === 'locked' ? 'doors_unlock' : 'doors_lock'}`]}
              className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                status.doors === 'locked'
                  ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-900/50'
                  : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50'
              } ${!isConnected ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {pendingCommands[`${vehicle.plaque}-${status.doors === 'locked' ? 'doors_unlock' : 'doors_lock'}`] ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  {status.doors === 'locked' ? <Unlock className="h-4 w-4 mr-2" /> : <Lock className="h-4 w-4 mr-2" />}
                  {status.doors === 'locked' ? 'Déverrouiller' : 'Verrouiller'}
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {/* Commandes secondaires */}
            {[
              { key: 'horn_flash', icon: Volume2, label: 'Klaxon' },
              { key: 'locate', icon: MapPin, label: 'Localiser' },
              { key: 'alarm_on', icon: Shield, label: 'Alarme' }
            ].map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                onClick={() => executeCommand(vehicle.plaque, key)}
                disabled={!isConnected || pendingCommands[`${vehicle.plaque}-${key}`]}
                className={`flex items-center justify-center px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 ${
                  !isConnected ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {pendingCommands[`${vehicle.plaque}-${key}`] ? (
                  <Loader className="h-3 w-3 animate-spin" />
                ) : (
                  <>
                    <Icon className="h-3 w-3 mr-1" />
                    {label}
                  </>
                )}
              </button>
            ))}
          </div>

          {/* Commandes d'urgence */}
          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => executeCommand(vehicle.plaque, 'emergency_stop')}
              disabled={!isConnected || pendingCommands[`${vehicle.plaque}-emergency_stop`]}
              className={`w-full flex items-center justify-center px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 bg-red-600 hover:bg-red-700 text-white ${
                !isConnected ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {pendingCommands[`${vehicle.plaque}-emergency_stop`] ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Arrêt d'Urgence
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dernière mise à jour */}
        {status.lastUpdate && (
          <div className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center">
            Dernière mise à jour: {new Date(status.lastUpdate).toLocaleTimeString('fr-FR')}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Commandes à Distance</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Contrôlez vos véhicules à distance en temps réel
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => setSelectedTab('control')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTab === 'control'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Radio className="h-4 w-4 mr-2" />
                Contrôle
              </button>
              <button
                onClick={() => setSelectedTab('history')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTab === 'history'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <History className="h-4 w-4 mr-2" />
                Historique
              </button>
            </div>
          </div>
        </div>

        {selectedTab === 'control' ? (
          <>
            {/* Filtres */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex-1 relative">
                <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Rechercher un véhicule..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>
              
              {/* Dropdown moderne des véhicules */}
              <div className="relative min-w-[250px]">
                <button
                  type="button"
                  onClick={() => setVehicleDropdownOpen(!vehicleDropdownOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <Car className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                    <span className={`text-sm ${selectedVehicle ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                      {selectedVehicle 
                        ? `${selectedVehicle} - ${mockVehiclesList.find(v => v.plaque === selectedVehicle)?.modele || ''}`
                        : 'Tous les véhicules'
                      }
                    </span>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${vehicleDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {vehicleDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setVehicleDropdownOpen(false)}
                    ></div>
                    <div className="absolute z-20 w-full mt-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl shadow-lg max-h-60 overflow-auto">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVehicle('');
                          setVehicleDropdownOpen(false);
                        }}
                        className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-150 ${
                          !selectedVehicle 
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-300' 
                            : 'text-gray-900 dark:text-white'
                        }`}
                      >
                        <Car className="h-4 w-4" />
                        <div className="flex-1">
                          <span className="text-sm font-medium">Tous les véhicules</span>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Afficher toute la flotte</p>
                        </div>
                        {!selectedVehicle && (
                          <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        )}
                      </button>
                      
                      {mockVehiclesList.map((vehicle) => (
                        <button
                          key={vehicle.plaque}
                          type="button"
                          onClick={() => {
                            setSelectedVehicle(vehicle.plaque);
                            setVehicleDropdownOpen(false);
                          }}
                          className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-150 ${
                            selectedVehicle === vehicle.plaque 
                              ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-300' 
                              : 'text-gray-900 dark:text-white'
                          }`}
                        >
                          <Truck className="h-4 w-4" />
                          <div className="flex-1">
                            <span className="text-sm font-medium">{vehicle.plaque}</span>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{vehicle.modele}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${
                              vehicle.statut === 'Actif' 
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                                : vehicle.statut === 'Maintenance'
                                ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'
                                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                            }`}>
                              {vehicle.statut}
                            </span>
                            {selectedVehicle === vehicle.plaque && (
                              <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Véhicules */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map(vehicle => (
                <VehicleCard key={vehicle.plaque} vehicle={vehicle} />
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Historique des commandes */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Historique des Commandes</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Toutes les commandes exécutées avec leur statut
                </p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Véhicule
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Commande
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Temps de réponse
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Date/Heure
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Utilisateur
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {commandHistory.map((command) => (
                      <tr key={command.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg mr-3">
                              <Car className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {command.vehicleId}
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">
                                {command.vehicleName}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {React.createElement(commandTypes[command.command]?.icon || Radio, {
                              className: `h-4 w-4 text-gray-600 dark:text-gray-400 mr-2`
                            })}
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {commandTypes[command.command]?.label || command.command}
                            </span>
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {command.details}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getCommandStatusBadge(command.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {command.responseTime ? `${command.responseTime}s` : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {command.timestamp.toLocaleDateString('fr-FR')}
                          <br />
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {command.timestamp.toLocaleTimeString('fr-FR')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <User className="h-4 w-4 text-gray-400 dark:text-gray-500 mr-2" />
                            <span className="text-sm text-gray-900 dark:text-white">{command.user}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Modal de confirmation de sécurité */}
        {showSecurityPrompt && currentCommand && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Confirmation de Sécurité
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Commande: {commandTypes[currentCommand.commandType]?.label}
                  </p>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                  {commandTypes[currentCommand.commandType]?.description}
                </p>
                
                {commandTypes[currentCommand.commandType]?.critical && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Code de sécurité
                    </label>
                    <input
                      type="password"
                      value={securityCode}
                      onChange={(e) => setSecurityCode(e.target.value)}
                      placeholder="Entrez le code de sécurité"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Code requis pour les commandes critiques
                    </p>
                  </div>
                )}
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={confirmCommand}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Confirmer
                </button>
                <button
                  onClick={() => {
                    setShowSecurityPrompt(false);
                    setSecurityCode('');
                    setCurrentCommand(null);
                  }}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RemoteControl; 