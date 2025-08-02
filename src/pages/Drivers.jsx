import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  Car, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MapPin,
  Award,
  FileText,
  Edit,
  Eye,
  UserCheck,
  UserX,
  Zap,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  ChevronDown,
  Camera,
  Download,
  Upload,
  Star,
  Shield,
  Activity,
  Timer,
  Fuel,
  AlertCircle,
  CheckCircle2,
  X,
  Users,
  Package,
  Truck,
  Navigation,
  Play,
  Square,
  Edit3,
  Target
} from 'lucide-react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import AddDriverModal from '../components/AddDriverModal';
import { mockVehiclesList, drivers, driversStats, courseTypes, coursePriorities, driverStatuses } from '../utils/mockData';
import CourseModal from '../components/CourseModal';
import ConfirmationModal from '../components/ConfirmationModal';

const Drivers = () => {
  const { user } = useClerkAuth();
  const [driversData, setDriversData] = useState(drivers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('tous');
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [isUpdateCourse, setIsUpdateCourse] = useState(false);
  const [modalType, setModalType] = useState('course');
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [actionDropdownOpen, setActionDropdownOpen] = useState(null);
  const [activeTab, setActiveTab] = useState('liste');
  const [confirmationModal, setConfirmationModal] = useState({
    isOpen: false,
    type: 'success',
    title: '',
    message: '',
    onConfirm: null,
    driver: null
  });

  const tabs = [
    { id: 'liste', label: 'Liste des chauffeurs', icon: Users },
    { id: 'performances', label: 'Performances', icon: Star },
    { id: 'alertes', label: 'Alertes', icon: AlertTriangle }
  ];

  const filteredDrivers = driversData.filter(driver => {
    const matchesSearch = 
      driver.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.telephone.includes(searchTerm) ||
      (driver.vehiculeAssocie && driver.vehiculeAssocie.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'tous' || driver.statut === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleAddDriver = (driverData) => {
    const newDriver = {
      ...driverData,
      id: driversData.length + 1,
      statut: 'disponible',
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
    
    setDriversData([...driversData, newDriver]);
    setShowAddModal(false);
  };

  const handleStartCourse = (driver) => {
    setSelectedDriver(driver);
    setIsUpdateCourse(false);
    setModalType('course');
    setShowCourseModal(true);
  };

  const handleStartMission = (driver) => {
    setSelectedDriver(driver);
    setIsUpdateCourse(false);
    setModalType('mission');
    setShowCourseModal(true);
  };

  const handleUpdateCourse = (driver) => {
    setSelectedDriver(driver);
    setIsUpdateCourse(true);
    // Déterminer le type selon les données existantes
    setModalType(driver.courseActuelle?.isMission ? 'mission' : 'course');
    setShowCourseModal(true);
  };

  const handleEndCourse = (driver) => {
    const activityType = driver.statut === 'en_mission' ? 'mission' : 'course';
    
    setConfirmationModal({
      isOpen: true,
      type: 'warning',
      title: `Terminer la ${activityType}`,
      message: `Voulez-vous vraiment terminer la ${activityType} de ${driver.nom} ${driver.prenom} ?`,
      onConfirm: () => confirmEndCourse(driver),
      driver: driver
    });
  };

  const confirmEndCourse = (driver) => {
    const activityType = driver.statut === 'en_mission' ? 'mission' : 'course';
    
    setDriversData(prev => prev.map(d => 
      d.id === driver.id 
        ? { ...d, statut: 'disponible', courseActuelle: null }
        : d
    ));
    
    setConfirmationModal({
      isOpen: true,
      type: 'success',
      title: `${activityType === 'mission' ? 'Mission terminée' : 'Course terminée'}`,
      message: `La ${activityType} de ${driver.nom} ${driver.prenom} a été terminée avec succès.`,
      onConfirm: () => setConfirmationModal(prev => ({ ...prev, isOpen: false })),
      driver: null
    });
  };

  const handleCourseSubmit = (courseData, isUpdate) => {
    const newStatus = courseData.isMission ? 'en_mission' : 'en_course';
    
    setDriversData(prev => prev.map(d => 
      d.id === selectedDriver.id 
        ? { 
            ...d, 
            statut: newStatus,
            courseActuelle: courseData,
            performance: {
              ...d.performance,
              nombreCourses: isUpdate ? d.performance.nombreCourses : d.performance.nombreCourses + 1
            }
          }
        : d
    ));
    setShowCourseModal(false);
    setSelectedDriver(null);
  };

  const getStatusBadge = (status) => {
    const config = driverStatuses[status] || { label: status, color: 'gray' };
    
    const colorClasses = {
      green: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
      blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400',
      purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400',
      gray: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300',
      yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[config.color]}`}>
        {config.label}
      </span>
    );
  };

  const getCourseTypeIcon = (type) => {
    const icons = {
      livraison: Truck,
      recuperation: Package,
      deplacement: Navigation
    };
    return icons[type] || Package;
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const ActionDropdown = ({ driver, onAction }) => {
    const isOpen = actionDropdownOpen === driver.id;
    
    return (
      <div className="relative">
        <button
          onClick={() => setActionDropdownOpen(isOpen ? null : driver.id)}
          className="p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <MoreHorizontal className="h-4 w-4 text-gray-600 dark:text-gray-400" />
        </button>
        
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setActionDropdownOpen(null)}
            ></div>
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-20">
              <div className="py-1">
                <button
                  onClick={() => {
                    onAction('view', driver);
                    setActionDropdownOpen(null);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Voir les détails
                </button>
                
                {driver.statut === 'disponible' && (
                  <>
                    <button
                      onClick={() => {
                        onAction('start_course', driver);
                        setActionDropdownOpen(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30 flex items-center"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Affecter une course
                    </button>
                    <button
                      onClick={() => {
                        onAction('start_mission', driver);
                        setActionDropdownOpen(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 flex items-center"
                    >
                      <Target className="h-4 w-4 mr-2" />
                      Affecter une mission
                    </button>
                  </>
                )}
                
                {(driver.statut === 'en_course' || driver.statut === 'en_mission') && (
                  <>
                    <button
                      onClick={() => {
                        onAction('update_course', driver);
                        setActionDropdownOpen(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 flex items-center"
                    >
                      <Edit3 className="h-4 w-4 mr-2" />
                      Modifier la {driver.statut === 'en_mission' ? 'mission' : 'course'}
                    </button>
                    <button
                      onClick={() => {
                        onAction('end_course', driver);
                        setActionDropdownOpen(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 flex items-center"
                    >
                      <Square className="h-4 w-4 mr-2" />
                      Terminer la {driver.statut === 'en_mission' ? 'mission' : 'course'}
                    </button>
                  </>
                )}
                
                <div className="border-t border-gray-100 dark:border-gray-700 mt-1 pt-1">
                  <button
                    onClick={() => {
                      onAction('edit', driver);
                      setActionDropdownOpen(null);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center"
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Modifier
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  const handleAction = (action, driver) => {
    switch (action) {
      case 'view':
        // Logique pour voir les détails
        break;
      case 'start_course':
        handleStartCourse(driver);
        break;
      case 'start_mission':
        handleStartMission(driver);
        break;
      case 'update_course':
        handleUpdateCourse(driver);
        break;
      case 'end_course':
        handleEndCourse(driver);
        break;
      case 'edit':
        // Logique pour éditer
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Gestion des Chauffeurs</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">
              {filteredDrivers.length} chauffeur{filteredDrivers.length > 1 ? 's' : ''} enregistré{filteredDrivers.length > 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Exporter</span>
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors"
            >
              <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Ajouter Chauffeur</span>
              <span className="sm:hidden">Ajouter</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{driversStats.total}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Disponibles</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{driversStats.disponibles}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En Course</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{driversStats.enCourse}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <Target className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En Mission</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{driversStats.enMission}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Alertes</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{driversStats.alertes}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
                <Star className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Note Moy.</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{driversStats.noteMoyenne}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'liste' && (
              <div className="space-y-6">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                      <input
                        type="text"
                        placeholder="Rechercher par nom, téléphone, véhicule..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <button
                      onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                      className="flex items-center justify-between w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <div className="flex items-center space-x-2">
                        <Filter className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                        <span>{statusFilter === 'tous' ? 'Tous les statuts' : statusFilter.replace('_', ' ')}</span>
                      </div>
                      <ChevronDown className={`h-4 w-4 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${statusDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {statusDropdownOpen && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setStatusDropdownOpen(false)}
                        ></div>
                        <div className="absolute right-0 z-20 mt-2 w-56 origin-top-right rounded-lg bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-white/5 focus:outline-none">
                          <div className="py-1">
                            <button
                              onClick={() => {
                                setStatusFilter('tous');
                                setStatusDropdownOpen(false);
                              }}
                              className={`group flex w-full items-center px-4 py-2 text-sm transition-colors duration-150 ${
                                statusFilter === 'tous'
                                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-400 font-medium'
                                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                              }`}
                            >
                              <span className={`mr-3 text-sm ${
                                statusFilter === 'tous' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                              }`}>
                                Tous les statuts
                              </span>
                              {statusFilter === 'tous' && (
                                <CheckCircle2 className="ml-auto h-4 w-4 text-blue-600 dark:text-blue-400" />
                              )}
                            </button>
                            {Object.entries(driverStatuses).map(([value, config]) => (
                              <button
                                key={value}
                                onClick={() => {
                                  setStatusFilter(value);
                                  setStatusDropdownOpen(false);
                                }}
                                className={`group flex w-full items-center px-4 py-2 text-sm transition-colors duration-150 ${
                                  statusFilter === value
                                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-400 font-medium'
                                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                                }`}
                              >
                                <span className={`mr-3 text-sm ${
                                  statusFilter === value ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                                }`}>
                                  {config.label}
                                </span>
                                {statusFilter === value && (
                                  <CheckCircle2 className="ml-auto h-4 w-4 text-blue-600 dark:text-blue-400" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Drivers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDrivers.map((driver) => (
                    <div key={driver.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md dark:hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                            {driver.photo ? (
                              <img src={driver.photo} alt={`${driver.prenom} ${driver.nom}`} className="h-12 w-12 rounded-full object-cover" />
                            ) : (
                              <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white">{driver.prenom} {driver.nom}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{driver.vehiculeAssocie}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <ActionDropdown driver={driver} onAction={handleAction} />
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Phone className="h-4 w-4 mr-2" />
                          {driver.telephone}
                        </div>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Mail className="h-4 w-4 mr-2" />
                          {driver.email}
                        </div>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <MapPin className="h-4 w-4 mr-2" />
                          {driver.adresse}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 mr-1" />
                          <span className={`text-sm font-medium ${
                            driver.performance.note >= 4.5 ? 'text-green-600 dark:text-green-400' :
                            driver.performance.note >= 4.0 ? 'text-blue-600 dark:text-blue-400' :
                            driver.performance.note >= 3.5 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'
                          }`}>
                            {driver.performance.note.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {driver.performance.nombreCourses} courses
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                            <Fuel className="h-3 w-3 mr-1" />
                            {driver.performance.consommationMoyenne.toFixed(1)}L/100km
                          </div>
                          <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                            <Timer className="h-3 w-3 mr-1" />
                            {driver.performance.heuresTravail.toFixed(1)}h
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          {getStatusBadge(driver.statut)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredDrivers.length === 0 && (
                  <div className="text-center py-12">
                    <UserCheck className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucun chauffeur trouvé</h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {searchTerm || statusFilter !== 'tous' 
                        ? 'Essayez de modifier vos critères de recherche'
                        : 'Commencez par ajouter un chauffeur'
                      }
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'performances' && (
              <div className="text-center py-8">
                <Star className="h-16 w-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Performances des Chauffeurs
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Tableau de bord des performances à venir
                </p>
              </div>
            )}

            {activeTab === 'alertes' && (
              <div className="text-center py-8">
                <AlertTriangle className="h-16 w-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Alertes et Notifications
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Système d'alertes à venir
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Course Modal */}
      <CourseModal
        isOpen={showCourseModal}
        onClose={() => setShowCourseModal(false)}
        onSubmit={handleCourseSubmit}
        driver={selectedDriver}
        isUpdate={isUpdateCourse}
        type={modalType}
      />

      {/* Add Driver Modal */}
      <AddDriverModal 
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddDriver}
        vehicles={mockVehiclesList}
      />

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={confirmationModal.isOpen}
        onClose={() => setConfirmationModal(prev => ({ ...prev, isOpen: false }))}
        onConfirm={confirmationModal.onConfirm}
        type={confirmationModal.type}
        title={confirmationModal.title}
        message={confirmationModal.message}
        showCancel={confirmationModal.type === 'warning'}
        confirmText={confirmationModal.type === 'warning' ? 'Confirmer' : 'OK'}
      />
    </div>
  );
};

export default Drivers; 