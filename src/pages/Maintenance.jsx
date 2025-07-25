import React, { useState } from 'react';
import { 
  Wrench, 
  AlertTriangle, 
  Calendar, 
  DollarSign, 
  Clock, 
  Settings, 
  Car, 
  CheckCircle, 
  XCircle,
  Plus,
  Edit3,
  Eye,
  MoreHorizontal,
  Search,
  Filter,
  ChevronDown,
  CheckCircle2,
  Users,
  Package,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Star,
  Fuel,
  Battery,
  Zap,
  AlertCircle,
  Timer,
  Target,
  FileText,
  Download,
  Upload
} from 'lucide-react';
import { useClerkAuth } from '../contexts/ClerkAuthContext';
import { maintenanceStats, maintenanceRecords, techniciens } from '../utils/mockData';
import AddMaintenanceModal from '../components/AddMaintenanceModal';

const Maintenance = () => {
  const { user } = useClerkAuth();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('tous');
  const [priorityFilter, setPriorityFilter] = useState('tous');
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(false);
  const [actionDropdownOpen, setActionDropdownOpen] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);



  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: TrendingUp },
    { id: 'planning', label: 'Planning', icon: Calendar },
    { id: 'historique', label: 'Historique', icon: Clock },
    { id: 'techniciens', label: 'Techniciens', icon: Users },
    { id: 'alertes', label: 'Alertes', icon: AlertTriangle }
  ];

  const statusOptions = [
    { value: 'tous', label: 'Tous les statuts', color: 'gray' },
    { value: 'planifiee', label: 'Planifiée', color: 'blue' },
    { value: 'en_cours', label: 'En cours', color: 'yellow' },
    { value: 'terminee', label: 'Terminée', color: 'green' },
    { value: 'retard', label: 'En retard', color: 'red' }
  ];

  const priorityOptions = [
    { value: 'tous', label: 'Toutes priorités', color: 'gray' },
    { value: 'normale', label: 'Normale', color: 'blue' },
    { value: 'urgente', label: 'Urgente', color: 'red' }
  ];

  const getStatusBadge = (status) => {
    const config = {
      planifiee: { label: 'Planifiée', color: 'bg-blue-100 text-blue-800' },
      en_cours: { label: 'En cours', color: 'bg-yellow-100 text-yellow-800' },
      terminee: { label: 'Terminée', color: 'bg-green-100 text-green-800' },
      retard: { label: 'En retard', color: 'bg-red-100 text-red-800' }
    };
    
    return config[status] || { label: status, color: 'bg-gray-100 text-gray-800' };
  };

  const getPriorityBadge = (priority) => {
    const config = {
      normale: { label: 'Normale', color: 'bg-gray-100 text-gray-800' },
      urgente: { label: 'Urgente', color: 'bg-red-100 text-red-800' }
    };
    
    return config[priority] || { label: priority, color: 'bg-gray-100 text-gray-800' };
  };

  const getTypeBadge = (type) => {
    const config = {
      preventive: { label: 'Préventive', color: 'bg-green-100 text-green-800' },
      curative: { label: 'Curative', color: 'bg-orange-100 text-orange-800' }
    };
    
    return config[type] || { label: type, color: 'bg-gray-100 text-gray-800' };
  };

  const getTechnicienStatusBadge = (status) => {
    const config = {
      disponible: { label: 'Disponible', color: 'bg-green-100 text-green-800' },
      en_intervention: { label: 'En intervention', color: 'bg-yellow-100 text-yellow-800' },
      repos: { label: 'Repos', color: 'bg-gray-100 text-gray-800' }
    };
    
    return config[status] || { label: status, color: 'bg-gray-100 text-gray-800' };
  };

  const filteredRecords = maintenanceRecords.filter(record => {
    const matchesSearch = 
      record.vehicule.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.intervention.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.technicien.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'tous' || record.statut === statusFilter;
    const matchesPriority = priorityFilter === 'tous' || record.priorite === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const StatCard = ({ title, value, icon: Icon, bgColor, textColor, subtitle }) => (
    <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-lg sm:text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-2 sm:p-3 rounded-lg ${bgColor}`}>
          <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${textColor}`} />
        </div>
      </div>
    </div>
  );

  const ActionDropdown = ({ record, onAction }) => {
    const isOpen = actionDropdownOpen === record.id;
    
    return (
      <div className="relative">
        <button
          onClick={() => setActionDropdownOpen(isOpen ? null : record.id)}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <MoreHorizontal className="h-4 w-4 text-gray-600" />
        </button>
        
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setActionDropdownOpen(null)}
            ></div>
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
              <div className="py-1">
                <button
                  onClick={() => {
                    onAction('view', record);
                    setActionDropdownOpen(null);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Voir détails
                </button>
                <button
                  onClick={() => {
                    onAction('edit', record);
                    setActionDropdownOpen(null);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                >
                  <Edit3 className="h-4 w-4 mr-2" />
                  Modifier
                </button>
                {record.statut === 'planifiee' && (
                  <button
                    onClick={() => {
                      onAction('start', record);
                      setActionDropdownOpen(null);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-green-700 hover:bg-green-50 flex items-center"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Démarrer
                  </button>
                )}
                {record.statut === 'en_cours' && (
                  <button
                    onClick={() => {
                      onAction('complete', record);
                      setActionDropdownOpen(null);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-blue-700 hover:bg-blue-50 flex items-center"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Terminer
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  const handleAction = (action, record) => {
    console.log(`Action ${action} pour maintenance ${record.id}`);
    // Ici, vous pouvez ajouter la logique pour chaque action
  };

  const handleAddMaintenance = (maintenanceData) => {
    console.log('Nouvelle maintenance programmée:', maintenanceData);
    // Ici vous pouvez ajouter la logique pour sauvegarder la maintenance
    // Par exemple, appel API ou mise à jour du state local
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Gestion de la Maintenance</h1>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">
              Suivi et planification des opérations de maintenance
            </p>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Exporter</span>
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm transition-colors"
            >
              <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Programmer</span>
              <span className="sm:hidden">Ajouter</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <StatCard 
            title="Véhicules Total" 
            value={maintenanceStats.totalVehicles} 
            icon={Car} 
            bgColor="bg-blue-100"
            textColor="text-blue-600"
          />
          <StatCard 
            title="En Maintenance" 
            value={maintenanceStats.enMaintenance} 
            icon={Wrench} 
            bgColor="bg-yellow-100"
            textColor="text-yellow-600"
          />
          <StatCard 
            title="Maintenance Prévues" 
            value={maintenanceStats.maintenancesPrevues} 
            icon={Calendar} 
            bgColor="bg-green-100"
            textColor="text-green-600"
          />
          <StatCard 
            title="En Retard" 
            value={maintenanceStats.maintenancesRetard} 
            icon={AlertTriangle} 
            bgColor="bg-red-100"
            textColor="text-red-600"
          />
        </div>

        {/* Coûts et Techniciens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <StatCard 
            title="Coût Mensuel" 
            value={`${maintenanceStats.coutMensuel.toLocaleString()} XOF`} 
            icon={DollarSign} 
            bgColor="bg-purple-100"
            textColor="text-purple-600"
            subtitle="Maintenance et pièces"
          />
          <StatCard 
            title="Techniciens" 
            value={`${maintenanceStats.techniciens.disponibles}/${maintenanceStats.techniciens.total}`} 
            icon={Users} 
            bgColor="bg-indigo-100"
            textColor="text-indigo-600"
            subtitle="Disponibles/Total"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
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
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Prochaines maintenances */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Prochaines Maintenances</h3>
                    <div className="space-y-3">
                      {maintenanceRecords.filter(r => r.statut === 'planifiee').slice(0, 3).map((record) => (
                        <div key={record.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Car className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{record.vehicule}</p>
                              <p className="text-sm text-gray-600">{record.intervention}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">{record.datePrevue}</p>
                            <p className="text-xs text-gray-500">{record.technicien}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Alertes */}
                  <div className="bg-red-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertes & Retards</h3>
                    <div className="space-y-3">
                      {maintenanceRecords.filter(r => r.statut === 'retard' || r.priorite === 'urgente').map((record) => (
                        <div key={record.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center">
                              <AlertTriangle className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{record.vehicule}</p>
                              <p className="text-sm text-gray-600">{record.intervention}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadge(record.statut).color}`}>
                              {getStatusBadge(record.statut).label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Statistiques rapides */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiques Rapides</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{maintenanceRecords.filter(r => r.type === 'preventive').length}</div>
                      <div className="text-sm text-gray-600">Préventives</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">{maintenanceRecords.filter(r => r.type === 'curative').length}</div>
                      <div className="text-sm text-gray-600">Curatives</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{maintenanceRecords.filter(r => r.statut === 'terminee').length}</div>
                      <div className="text-sm text-gray-600">Terminées</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{maintenanceRecords.reduce((sum, r) => sum + r.cout, 0).toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Coût Total (XOF)</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'planning' && (
              <div className="space-y-6">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Rechercher par véhicule, intervention, technicien..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {/* Status Filter */}
                    <div className="relative">
                      <button
                        onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                        className="flex items-center justify-between w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center space-x-2">
                          <Filter className="h-4 w-4 text-gray-400" />
                          <span>{statusOptions.find(s => s.value === statusFilter)?.label}</span>
                        </div>
                        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${statusDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {statusDropdownOpen && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setStatusDropdownOpen(false)}></div>
                          <div className="absolute right-0 z-20 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200">
                            <div className="py-1">
                              {statusOptions.map((option) => (
                                <button
                                  key={option.value}
                                  onClick={() => {
                                    setStatusFilter(option.value);
                                    setStatusDropdownOpen(false);
                                  }}
                                  className={`group flex w-full items-center px-4 py-2 text-sm transition-colors ${
                                    statusFilter === option.value
                                      ? 'bg-blue-50 text-blue-900 font-medium'
                                      : 'text-gray-700 hover:bg-gray-100'
                                  }`}
                                >
                                  <span className="flex-1">{option.label}</span>
                                  {statusFilter === option.value && (
                                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Priority Filter */}
                    <div className="relative">
                      <button
                        onClick={() => setPriorityDropdownOpen(!priorityDropdownOpen)}
                        className="flex items-center justify-between w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4 text-gray-400" />
                          <span>{priorityOptions.find(p => p.value === priorityFilter)?.label}</span>
                        </div>
                        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${priorityDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {priorityDropdownOpen && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setPriorityDropdownOpen(false)}></div>
                          <div className="absolute right-0 z-20 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200">
                            <div className="py-1">
                              {priorityOptions.map((option) => (
                                <button
                                  key={option.value}
                                  onClick={() => {
                                    setPriorityFilter(option.value);
                                    setPriorityDropdownOpen(false);
                                  }}
                                  className={`group flex w-full items-center px-4 py-2 text-sm transition-colors ${
                                    priorityFilter === option.value
                                      ? 'bg-blue-50 text-blue-900 font-medium'
                                      : 'text-gray-700 hover:bg-gray-100'
                                  }`}
                                >
                                  <span className="flex-1">{option.label}</span>
                                  {priorityFilter === option.value && (
                                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Maintenance Records */}
                <div className="bg-white rounded-lg border border-gray-200">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Planning des Maintenances</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Véhicule</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Intervention</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priorité</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Technicien</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Coût</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredRecords.map((record) => (
                          <tr key={record.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                  <Car className="h-5 w-5 text-blue-600" />
                                </div>
                                <div className="ml-3">
                                  <div className="text-sm font-medium text-gray-900">{record.vehicule}</div>
                                  <div className="text-sm text-gray-500">{record.marque} {record.modele}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900">{record.intervention}</div>
                              <div className="text-sm text-gray-500">{record.dureeEstimee}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs rounded-full ${getTypeBadge(record.type).color}`}>
                                {getTypeBadge(record.type).label}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadge(record.statut).color}`}>
                                {getStatusBadge(record.statut).label}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs rounded-full ${getPriorityBadge(record.priorite).color}`}>
                                {getPriorityBadge(record.priorite).label}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {record.datePrevue}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {record.technicien}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {record.cout.toLocaleString()} XOF
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <ActionDropdown record={record} onAction={handleAction} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'historique' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg border border-gray-200">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Historique des Maintenances</h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {maintenanceRecords.filter(r => r.statut === 'terminee').map((record) => (
                        <div key={record.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                              <CheckCircle className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{record.vehicule} - {record.intervention}</p>
                              <p className="text-sm text-gray-600">Par {record.technicien} • {record.datePrevue}</p>
                              <p className="text-sm text-gray-500">{record.commentaires}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-semibold text-gray-900">{record.cout.toLocaleString()} XOF</p>
                            <p className="text-sm text-gray-500">{record.kilometrage.toLocaleString()} km</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'techniciens' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {techniciens.map((technicien) => (
                    <div key={technicien.id} className="bg-white border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                          {technicien.photo ? (
                            <img src={technicien.photo} alt={technicien.nom} className="h-12 w-12 rounded-full object-cover" />
                          ) : (
                            <Users className="h-6 w-6 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{technicien.prenom} {technicien.nom}</h3>
                          <p className="text-sm text-gray-600">{technicien.specialite}</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Statut</span>
                          <span className={`px-2 py-1 text-xs rounded-full ${getTechnicienStatusBadge(technicien.statut).color}`}>
                            {getTechnicienStatusBadge(technicien.statut).label}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Note</span>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-500 mr-1" />
                            <span className="text-sm font-medium">{technicien.note}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Interventions</span>
                          <span className="text-sm font-medium">{technicien.interventions}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Phone className="h-4 w-4" />
                          <span>{technicien.telephone}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Mail className="h-4 w-4" />
                          <span>{technicien.email}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'alertes' && (
              <div className="space-y-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-red-800 mb-4">Alertes Critiques</h3>
                  <div className="space-y-4">
                    {maintenanceRecords
                      .filter(r => r.statut === 'retard' || r.priorite === 'urgente')
                      .map((record) => (
                        <div key={record.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-red-200">
                          <div className="flex items-center space-x-4">
                            <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center">
                              <AlertTriangle className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{record.vehicule}</p>
                              <p className="text-sm text-gray-600">{record.intervention}</p>
                              <p className="text-sm text-red-600">
                                {record.statut === 'retard' ? 'Maintenance en retard' : 'Priorité urgente'}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">{record.datePrevue}</p>
                            <p className="text-sm text-gray-500">{record.technicien}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-yellow-800 mb-4">Maintenances Préventives à Prévoir</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-yellow-200">
                      <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                          <Clock className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">DK-7890-IJ</p>
                          <p className="text-sm text-gray-600">Révision 20 000 km</p>
                          <p className="text-sm text-yellow-600">Kilométrage atteint dans 5 jours</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">2024-01-30</p>
                        <p className="text-sm text-gray-500">À assigner</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Maintenance Modal */}
      <AddMaintenanceModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddMaintenance}
      />
    </div>
  );
};

export default Maintenance; 