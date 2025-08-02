import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus,
  Eye, 
  RotateCcw, 
  Power,
  PowerOff,
  Car,
  Calendar,
  Settings,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreHorizontal,
  ChevronDown
} from 'lucide-react';
import { mockVehiclesList, moduleLabels } from '../utils/mockData';
import AddVehicleModal from '../components/AddVehicleModal';

const Vehicles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('tous');
  const [vehicles, setVehicles] = useState(mockVehiclesList);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openActionMenus, setOpenActionMenus] = useState({});
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const dropdownRef = useRef(null);

  const statusOptions = [
    { value: 'tous', label: 'Tous les statuts', icon: Filter },
    { value: 'actif', label: 'Actif', icon: CheckCircle },
    { value: 'inactif', label: 'Inactif', icon: XCircle },
    { value: 'maintenance', label: 'Maintenance', icon: Settings },
    { value: 'expiré', label: 'Expiré', icon: AlertCircle }
  ];

  // Fermer les dropdowns quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Fermer le dropdown de filtre de statut
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      
      // Fermer tous les menus d'actions
      const clickedElement = event.target.closest('.relative');
      if (!clickedElement || !clickedElement.querySelector('[aria-haspopup="true"]')) {
        setOpenActionMenus({});
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleStatusSelect = (status) => {
    setStatusFilter(status);
    setIsDropdownOpen(false);
  };

  const getSelectedStatusLabel = () => {
    const selected = statusOptions.find(option => option.value === statusFilter);
    return selected ? selected.label : 'Tous les statuts';
  };

  const toggleActionMenu = (vehicleId) => {
    setOpenActionMenus(prev => ({
      ...prev,
      [vehicleId]: !prev[vehicleId]
    }));
  };

  const closeActionMenu = (vehicleId) => {
    setOpenActionMenus(prev => ({
      ...prev,
      [vehicleId]: false
    }));
  };

  const handleVehicleAction = (vehicleId, action) => {
    console.log(`Action ${action} pour véhicule ${vehicleId}`);
    closeActionMenu(vehicleId);
    // Ici vous pouvez ajouter la logique pour chaque action
  };

  const handleAddVehicle = (newVehicle) => {
    setVehicles(prev => [...prev, newVehicle]);
    console.log('Véhicule ajouté avec succès:', newVehicle);
    // Ici vous pouvez ajouter une notification de succès
  };

  const getStatusColor = (status) => {
    if (!status) return 'bg-gray-100 text-gray-800';
    
    switch (status.toLowerCase()) {
      case 'actif':
        return 'bg-green-100 text-green-800';
      case 'inactif':
        return 'bg-gray-100 text-gray-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      case 'expiré':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    if (!status) return <XCircle className="h-4 w-4 text-gray-600" />;
    
    switch (status.toLowerCase()) {
      case 'actif':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'inactif':
        return <XCircle className="h-4 w-4 text-gray-600" />;
      case 'maintenance':
        return <Settings className="h-4 w-4 text-yellow-600" />;
      case 'expiré':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <XCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const isSubscriptionExpiringSoon = (dateStr) => {
    const expDate = new Date(dateStr);
    const today = new Date();
    const diffTime = expDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays > 0;
  };

  const isSubscriptionExpired = (dateStr) => {
    const expDate = new Date(dateStr);
    const today = new Date();
    return expDate < today;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getActiveModulesCount = (modules) => {
    return Object.values(modules).filter(Boolean).length;
  };

  const toggleModule = (vehicleId, moduleKey) => {
    setVehicles(vehicles.map(vehicle => 
      vehicle.id === vehicleId 
        ? {
            ...vehicle,
            modules: {
              ...vehicle.modules,
              [moduleKey]: !vehicle.modules[moduleKey]
            }
          }
        : vehicle
    ));
  };

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.plaque.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.proprietaire.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.modele.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'tous' || (vehicle.statut && vehicle.statut.toLowerCase() === statusFilter.toLowerCase());
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Gestion des Véhicules</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm sm:text-base">
              {filteredVehicles.length} véhicule{filteredVehicles.length > 1 ? 's' : ''} enregistré{filteredVehicles.length > 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors"
            >
              <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Ajouter Véhicule</span>
              <span className="sm:hidden">Ajouter</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Rechercher par plaque, propriétaire ou modèle..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>
            </div>
            <div className="relative inline-block text-left" ref={dropdownRef}>
              <div>
                <button 
                  type="button" 
                  className="inline-flex w-full justify-center gap-x-1.5 rounded-lg bg-white dark:bg-gray-700 px-3 py-2 text-sm font-semibold text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-300 dark:ring-gray-600 ring-inset hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                >
                  <Filter className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                  {getSelectedStatusLabel()}
                  <ChevronDown className={`-mr-1 h-4 w-4 text-gray-400 dark:text-gray-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {isDropdownOpen && (
                <div 
                  className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-lg bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-gray-700 focus:outline-none transition ease-out duration-100 transform opacity-100 scale-100"
                  role="menu" 
                  aria-orientation="vertical" 
                  aria-labelledby="menu-button" 
                  tabIndex="-1"
                >
                  <div className="py-1" role="none">
                    {statusOptions.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <button
                          key={option.value}
                          onClick={() => handleStatusSelect(option.value)}
                          className={`group flex w-full items-center px-4 py-2 text-sm transition-colors duration-150 ${
                            statusFilter === option.value
                              ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-400 font-medium'
                              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                          }`}
                          role="menuitem"
                          tabIndex="-1"
                        >
                          <IconComponent className={`mr-3 h-4 w-4 ${
                            statusFilter === option.value ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
                          }`} />
                          {option.label}
                          {statusFilter === option.value && (
                            <CheckCircle className="ml-auto h-4 w-4 text-blue-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Vehicles Table */}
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
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[140px]">
                    Véhicule
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[100px]">
                    Statut
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[160px]">
                    Modules Actifs
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[130px]">
                    Fin Abonnement
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[150px]">
                    Propriétaire
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider min-w-[120px]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                  {filteredVehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                                              <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                            <Car className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{vehicle.plaque}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">{vehicle.modele}</div>
                          </div>
                        </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getStatusIcon(vehicle.statut)}
                        <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(vehicle.statut)}`}>
                          {vehicle.statut}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(vehicle.modules).map(([key, isActive]) => (
                          <button
                            key={key}
                            onClick={() => toggleModule(vehicle.id, key)}
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                              isActive 
                                ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {isActive ? <Power className="h-3 w-3 mr-1" /> : <PowerOff className="h-3 w-3 mr-1" />}
                            <span className="hidden sm:inline">{moduleLabels[key]}</span>
                            <span className="sm:hidden">{key.toUpperCase()}</span>
                          </button>
                        ))}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {getActiveModulesCount(vehicle.modules)}/4 modules actifs
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        <div>
                          <div className={`text-sm font-medium ${
                            isSubscriptionExpired(vehicle.dateFinAbonnement) 
                              ? 'text-red-600' 
                              : isSubscriptionExpiringSoon(vehicle.dateFinAbonnement)
                              ? 'text-yellow-600'
                              : 'text-gray-900'
                          }`}>
                            {formatDate(vehicle.dateFinAbonnement)}
                          </div>
                          {isSubscriptionExpiringSoon(vehicle.dateFinAbonnement) && !isSubscriptionExpired(vehicle.dateFinAbonnement) && (
                            <div className="text-xs text-yellow-600">Expire bientôt</div>
                          )}
                          {isSubscriptionExpired(vehicle.dateFinAbonnement) && (
                            <div className="text-xs text-red-600">Expiré</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{vehicle.proprietaire}</div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="relative inline-block text-left">
                        <button 
                          type="button"
                          className="inline-flex items-center justify-center gap-x-1.5 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onClick={() => toggleActionMenu(vehicle.id)}
                          aria-expanded={openActionMenus[vehicle.id] || false}
                          aria-haspopup="true"
                        >
                          Actions
                          <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${openActionMenus[vehicle.id] ? 'rotate-180' : ''}`} />
                        </button>

                        {openActionMenus[vehicle.id] && (
                          <div 
                            className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none transition ease-out duration-100 transform opacity-100 scale-100"
                            role="menu" 
                            aria-orientation="vertical" 
                            tabIndex="-1"
                          >
                            <div className="py-1" role="none">
                              <button
                                onClick={() => handleVehicleAction(vehicle.id, 'voir-details')}
                                className="group flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                                role="menuitem"
                                tabIndex="-1"
                              >
                                <Eye className="mr-3 h-4 w-4 text-blue-500 group-hover:text-blue-600" />
                                Voir les détails
                              </button>
                              <button
                                onClick={() => handleVehicleAction(vehicle.id, 'renouveler')}
                                className="group flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                                role="menuitem"
                                tabIndex="-1"
                              >
                                <RotateCcw className="mr-3 h-4 w-4 text-green-500 group-hover:text-green-600" />
                                Renouveler abonnement
                              </button>
                              <div className="border-t border-gray-100"></div>
                              <button
                                onClick={() => handleVehicleAction(vehicle.id, 'modifier')}
                                className="group flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                                role="menuitem"
                                tabIndex="-1"
                              >
                                <Settings className="mr-3 h-4 w-4 text-gray-500 group-hover:text-gray-600" />
                                Modifier
                              </button>
                              <button
                                onClick={() => handleVehicleAction(vehicle.id, 'supprimer')}
                                className="group flex w-full items-center px-4 py-2 text-sm text-red-700 hover:bg-red-50 hover:text-red-900 transition-colors duration-150"
                                role="menuitem"
                                tabIndex="-1"
                              >
                                <XCircle className="mr-3 h-4 w-4 text-red-500 group-hover:text-red-600" />
                                Supprimer
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredVehicles.length === 0 && (
            <div className="text-center py-12">
              <Car className="mx-auto h-12 w-12 text-gray-300" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun véhicule trouvé</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || statusFilter !== 'tous' 
                  ? 'Essayez de modifier vos critères de recherche'
                  : 'Commencez par ajouter un véhicule à votre flotte'
                }
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Vehicle Modal */}
      <AddVehicleModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddVehicle}
      />
    </div>
  );
};

export default Vehicles; 