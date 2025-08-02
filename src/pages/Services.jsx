import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  CheckCircle, 
  XCircle, 
  Euro, 
  Zap, 
  Car, 
  Users, 
  Phone, 
  Mail, 
  ExternalLink, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown, 
  Award, 
  Target, 
  Timer, 
  Gauge, 
  FileText, 
  CreditCard, 
  Bookmark, 
  Bell, 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  MoreHorizontal, 
  ChevronDown, 
  ChevronRight,
  Truck,
  Settings,
  Camera,
  Building,
  Wrench,
  DollarSign,
  Percent,
  Calendar as CalendarIcon,
  User,
  Badge,
  ThumbsUp,
  ThumbsDown,
  Activity,
  BarChart3
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { mockVehiclesList } from '../utils/mockData';

const Services = () => {
  const { isDarkMode } = useTheme();
  const [selectedTab, setSelectedTab] = useState('insurance'); // 'insurance' or 'technical'
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [selectedInsurer, setSelectedInsurer] = useState(null);
  const [vehicleInsurances, setVehicleInsurances] = useState({});
  const [technicalVisits, setTechnicalVisits] = useState({});
  const [pendingBookings, setPendingBookings] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [showRenewalModal, setShowRenewalModal] = useState(false);
  const [selectedVehicleForRenewal, setSelectedVehicleForRenewal] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedVehicleForBooking, setSelectedVehicleForBooking] = useState(null);
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [successTitle, setSuccessTitle] = useState('');
  const [successIcon, setSuccessIcon] = useState('success');

  // Fonction utilitaire pour détecter les logos image
  const isImageLogo = (logoPath) => {
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.svg'];
    return imageExtensions.some(ext => logoPath.includes(ext));
  };

  // Fonction pour obtenir l'emoji de fallback
  const getFallbackEmoji = (insurerId) => {
    const fallbackEmojis = {
      'allianz': '🛡️',
      'axa': '🔥',
      'cnart': '⚡'
    };
    return fallbackEmojis[insurerId] || '🏢';
  };

  // Fonction pour afficher les notifications de succès
  const showSuccess = (title, message, icon = 'success') => {
    setSuccessTitle(title);
    setSuccessMessage(message);
    setSuccessIcon(icon);
    setShowSuccessModal(true);
  };

  // Partenaires assurance mockés
  const insurancePartners = [
    {
      id: 'allianz',
      name: 'Allianz Sénégal',
      logo: '/allianz-logo.png', // Logo réel
      rating: 4.8,
      speciality: 'Flotte commerciale',
      coverage: ['Tous risques', 'Vol', 'Incendie', 'Responsabilité civile'],
      features: ['Télématique incluse', 'Bonus écologique', 'Assistance 24h/7j'],
      basePrice: 850000,
      discountPotential: 0.15,
      processingTime: '24h',
      phone: '+221 33 123 45 67',
      email: 'flotte@allianz.sn'
    },
    {
      id: 'axa',
      name: 'AXA Assurances',
      logo: '/axa-logo.jpg', // Logo réel
      rating: 4.6,
      speciality: 'Innovation digitale',
      coverage: ['Tous risques', 'Catastrophes naturelles', 'Cyber-risques'],
      features: ['Souscription digitale', 'Ajustement mensuel', 'App mobile'],
      basePrice: 920000,
      discountPotential: 0.12,
      processingTime: '12h',
      phone: '+221 33 234 56 78',
      email: 'pro@axa.sn'
    },
    {
      id: 'cnart',
      name: 'CNART',
      logo: '⚡',
      rating: 4.4,
      speciality: 'Transport routier',
      coverage: ['Responsabilité civile', 'Marchandises', 'Défense pénale'],
      features: ['Tarifs préférentiels', 'Formation chauffeurs', 'Expertise locale'],
      basePrice: 780000,
      discountPotential: 0.18,
      processingTime: '48h',
      phone: '+221 33 345 67 89',
      email: 'transport@cnart.sn'
    }
  ];

  // Centres de visite technique
  const technicalCenters = [
    {
      id: 'dakar_auto',
      name: 'Centre Auto Dakar',
      address: 'Route de Rufisque, Dakar',
      coordinates: { lat: 14.7167, lng: -17.4441 },
      rating: 4.7,
      specialties: ['Véhicules légers', 'Utilitaires', 'Poids lourds'],
      services: ['Visite technique', 'Contrôle pollution', 'Éclairage'],
      availableSlots: ['2024-01-20 09:00', '2024-01-20 14:00', '2024-01-21 10:30'],
      price: 25000,
      duration: 45,
      phone: '+221 33 456 78 90',
      certified: true
    },
    {
      id: 'pikine_tech',
      name: 'Pikine Technique',
      address: 'Pikine Icotaf, Dakar',
      coordinates: { lat: 14.7549, lng: -17.3915 },
      rating: 4.5,
      specialties: ['Véhicules légers', 'Motos', 'Remorques'],
      services: ['Visite technique', 'Expertise', 'Homologation'],
      availableSlots: ['2024-01-19 15:00', '2024-01-22 08:30', '2024-01-23 11:00'],
      price: 22000,
      duration: 40,
      phone: '+221 33 567 89 01',
      certified: true
    },
    {
      id: 'guediawaye_centre',
      name: 'Centre Guédiawaye',
      address: 'Guédiawaye Nord, Dakar',
      coordinates: { lat: 14.7731, lng: -17.4021 },
      rating: 4.3,
      specialties: ['Tous véhicules', 'Express'],
      services: ['Visite technique', 'Contre-visite', 'Duplicata'],
      availableSlots: ['2024-01-21 13:30', '2024-01-24 09:00', '2024-01-25 16:00'],
      price: 28000,
      duration: 35,
      phone: '+221 33 678 90 12',
      certified: true
    }
  ];

  // Initialiser les données d'assurance des véhicules
  useEffect(() => {
    const initialInsurances = {};
    const initialVisits = {};
    const initialNotifications = [];

    mockVehiclesList.forEach((vehicle, index) => {
      const expirationDate = new Date();
      expirationDate.setDate(expirationDate.getDate() + (30 + index * 15)); // Étalement des dates

      const lastVisitDate = new Date();
      lastVisitDate.setFullYear(lastVisitDate.getFullYear() - 1);
      lastVisitDate.setMonth(lastVisitDate.getMonth() + index * 2);

      const nextVisitDate = new Date(lastVisitDate);
      nextVisitDate.setFullYear(nextVisitDate.getFullYear() + 1);

      initialInsurances[vehicle.plaque] = {
        insurer: insurancePartners[index % insurancePartners.length],
        policyNumber: `POL-${vehicle.plaque.replace('-', '')}-${new Date().getFullYear()}`,
        startDate: new Date(2024, 0, 1),
        expirationDate,
        premium: 850000 + (index * 50000),
        coverage: 'Tous risques',
        drivingScore: 75 + (index * 5),
        claimsHistory: Math.floor(Math.random() * 3),
        status: expirationDate.getTime() - Date.now() < 30 * 24 * 60 * 60 * 1000 ? 'expiring' : 'active'
      };

      initialVisits[vehicle.plaque] = {
        lastVisit: lastVisitDate,
        nextDue: nextVisitDate,
        status: nextVisitDate.getTime() - Date.now() < 30 * 24 * 60 * 60 * 1000 ? 'due' : 'ok',
        center: technicalCenters[index % technicalCenters.length],
        certificateNumber: `VT-${vehicle.plaque.replace('-', '')}-${lastVisitDate.getFullYear()}`,
        isValid: nextVisitDate > new Date()
      };

      // Ajouter notifications pour véhicules avec problèmes
      if (initialInsurances[vehicle.plaque].status === 'expiring') {
        initialNotifications.push({
          id: `ins-${vehicle.plaque}`,
          type: 'insurance',
          priority: 'high',
          vehicleId: vehicle.plaque,
          title: 'Assurance expirant bientôt',
          message: `L'assurance du véhicule ${vehicle.plaque} expire le ${expirationDate.toLocaleDateString('fr-FR')}`,
          daysLeft: Math.ceil((expirationDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000)),
          action: 'renew'
        });
      }

      if (initialVisits[vehicle.plaque].status === 'due') {
        initialNotifications.push({
          id: `tech-${vehicle.plaque}`,
          type: 'technical',
          priority: 'medium',
          vehicleId: vehicle.plaque,
          title: 'Visite technique à programmer',
          message: `La visite technique du véhicule ${vehicle.plaque} est due`,
          daysLeft: Math.ceil((nextVisitDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000)),
          action: 'book'
        });
      }
    });

    setVehicleInsurances(initialInsurances);
    setTechnicalVisits(initialVisits);
    setNotifications(initialNotifications);
  }, []);

  // Calculer le score de conduite pour recommandations
  const calculateDrivingScore = (vehicleId) => {
    const insurance = vehicleInsurances[vehicleId];
    if (!insurance) return 70;
    
    // Score basé sur historique sinistres et comportement
    let score = 100;
    score -= insurance.claimsHistory * 15; // -15 points par sinistre
    score = Math.max(score, 50); // Score minimum
    
    return score;
  };

  // Obtenir recommandations d'assurance personnalisées
  const getInsuranceRecommendations = (vehicleId) => {
    const drivingScore = calculateDrivingScore(vehicleId);
    const vehicle = mockVehiclesList.find(v => v.plaque === vehicleId);
    
    return insurancePartners.map(partner => {
      let adjustedPrice = partner.basePrice;
      let discountRate = 0;
      
      // Discount basé sur score de conduite
      if (drivingScore >= 90) {
        discountRate = partner.discountPotential;
      } else if (drivingScore >= 80) {
        discountRate = partner.discountPotential * 0.7;
      } else if (drivingScore >= 70) {
        discountRate = partner.discountPotential * 0.4;
      }
      
      adjustedPrice = adjustedPrice * (1 - discountRate);
      
      return {
        ...partner,
        adjustedPrice,
        discountRate,
        drivingScore,
        savings: partner.basePrice - adjustedPrice,
        recommendationScore: (partner.rating * 20) + (discountRate * 100) + (drivingScore * 0.5)
      };
    }).sort((a, b) => b.recommendationScore - a.recommendationScore);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Assurance & Services</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Gérez vos assurances et visites techniques avec nos partenaires
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => setSelectedTab('insurance')}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTab === 'insurance'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Shield className="h-4 w-4 mr-2" />
                Assurances
              </button>
              <button
                onClick={() => setSelectedTab('technical')}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTab === 'technical'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Wrench className="h-4 w-4 mr-2" />
                Visite Technique
              </button>
            </div>
          </div>
        </div>

        {/* Notifications critiques modernes */}
        {notifications.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Centre de Notifications
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Actions urgentes requises pour votre flotte
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                  {notifications.filter(n => n.priority === 'high').length} urgent
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                  {notifications.filter(n => n.priority === 'medium').length} important
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notifications.map(notification => (
                <div key={notification.id} className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
                  notification.priority === 'high' 
                    ? 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/30 border-2 border-red-200 dark:border-red-800' 
                    : 'bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/30 border-2 border-yellow-200 dark:border-yellow-800'
                }`}>
                  {/* Icône d'alerte flottante */}
                  <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center ${
                    notification.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}>
                    {notification.priority === 'high' ? (
                      <AlertTriangle className="h-4 w-4 text-white" />
                    ) : (
                      <Clock className="h-4 w-4 text-white" />
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <div className={`w-3 h-3 rounded-full mr-2 ${
                            notification.priority === 'high' ? 'bg-red-500 animate-pulse' : 'bg-yellow-500'
                          }`}></div>
                          <span className={`text-xs font-semibold uppercase tracking-wide ${
                            notification.priority === 'high' ? 'text-red-700 dark:text-red-300' : 'text-yellow-700 dark:text-yellow-300'
                          }`}>
                            {notification.priority === 'high' ? 'Urgent' : 'Important'}
                          </span>
                        </div>
                        <h4 className="font-bold text-gray-900 dark:text-white text-lg mb-2">
                          {notification.title}
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {notification.message}
                        </p>
                      </div>
                    </div>

                    {/* Badge véhicule */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                          <Car className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {notification.vehicleId}
                        </span>
                      </div>
                      <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${
                        notification.daysLeft > 0 
                          ? 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300' 
                          : 'bg-red-500 text-white'
                      }`}>
                        <Timer className="h-3 w-3" />
                        <span>
                          {notification.daysLeft > 0 ? `${notification.daysLeft} jours` : 'Expiré'}
                        </span>
                      </div>
                    </div>

                    {/* Bouton d'action moderne */}
                    <button 
                      onClick={() => {
                        if (notification.action === 'renew') {
                          setSelectedVehicleForRenewal(notification.vehicleId);
                          setShowRenewalModal(true);
                        } else {
                          setSelectedVehicleForBooking(notification.vehicleId);
                          setShowBookingModal(true);
                        }
                      }}
                      className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-opacity-50 ${
                        notification.action === 'renew'
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl focus:ring-blue-400'
                          : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl focus:ring-green-400'
                      }`}
                    >
                      <div className="flex items-center justify-center space-x-2">
                        {notification.action === 'renew' ? (
                          <>
                            <RefreshCw className="h-4 w-4" />
                            <span>Renouveler Maintenant</span>
                          </>
                        ) : (
                          <>
                            <Calendar className="h-4 w-4" />
                            <span>Programmer Visite</span>
                          </>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Effet de brillance au survol */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contenu principal selon l'onglet sélectionné */}
        {selectedTab === 'insurance' ? (
          <div className="space-y-8">
            {/* Dashboard assurances */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Véhicules</p>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                      {mockVehiclesList.length}
                    </p>
                  </div>
                  <Car className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">Assurés</p>
                    <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                      {Object.values(vehicleInsurances).filter(ins => ins.status === 'active').length}
                    </p>
                  </div>
                  <Shield className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl p-6 border border-orange-200 dark:border-orange-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Expirent bientôt</p>
                    <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                      {Object.values(vehicleInsurances).filter(ins => ins.status === 'expiring').length}
                    </p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Économies potentielles</p>
                    <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                      {Math.round(Object.values(vehicleInsurances).reduce((acc, ins) => 
                        acc + (ins.premium * 0.1), 0) / 1000)}K
                    </p>
                  </div>
                  <TrendingDown className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </div>

            {/* Liste des véhicules avec statut assurance */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Portfolio des Assurances</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Gérez et renouvelez vos polices d'assurance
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
                        Assureur
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Expiration
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Prime annuelle
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Score conduite
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {mockVehiclesList.map((vehicle) => {
                      const insurance = vehicleInsurances[vehicle.plaque];
                      if (!insurance) return null;
                      
                      return (
                        <tr key={vehicle.plaque} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg mr-3">
                                <Truck className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  {vehicle.plaque}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {vehicle.modele}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex items-center justify-center w-10 h-10 mr-3">
                                {isImageLogo(insurance.insurer.logo) ? (
                                  <img 
                                    src={insurance.insurer.logo} 
                                    alt={insurance.insurer.name}
                                    className="w-8 h-8 object-contain"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                      e.target.nextSibling.style.display = 'block';
                                    }}
                                  />
                                ) : null}
                                <span className={`text-lg ${isImageLogo(insurance.insurer.logo) ? 'hidden' : 'block'}`}>
                                  {isImageLogo(insurance.insurer.logo) ? (
                                    getFallbackEmoji(insurance.insurer.id)
                                  ) : insurance.insurer.logo}
                                </span>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  {insurance.insurer.name}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {insurance.policyNumber}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              insurance.status === 'active' 
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                            }`}>
                              {insurance.status === 'active' ? 'Actif' : 'À renouveler'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {insurance.expirationDate.toLocaleDateString('fr-FR')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {(insurance.premium / 1000).toFixed(0)}K CFA
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                insurance.drivingScore >= 85 
                                  ? 'bg-green-100 text-green-800'
                                  : insurance.drivingScore >= 70
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {insurance.drivingScore}
                              </div>
                              <span className="ml-2 text-sm text-gray-500">/ 100</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedVehicle(vehicle.plaque);
                                  setShowRecommendations(true);
                                }}
                                className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              >
                                Comparer
                              </button>
                              <button 
                                onClick={() => {
                                  setSelectedVehicleForRenewal(vehicle.plaque);
                                  setShowRenewalModal(true);
                                }}
                                className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                              >
                                Renouveler
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Dashboard visite technique */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-xl p-6 border border-emerald-200 dark:border-emerald-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Visites à jour</p>
                    <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
                      {Object.values(technicalVisits).filter(visit => visit.status === 'ok').length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Visites programmées</p>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                      {Object.values(technicalVisits).filter(visit => visit.status === 'scheduled').length}
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-600 dark:text-red-400">Visites dues</p>
                    <p className="text-2xl font-bold text-red-900 dark:text-red-100">
                      {Object.values(technicalVisits).filter(visit => visit.status === 'due').length}
                    </p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Centres partenaires</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {technicalCenters.length}
                    </p>
                  </div>
                  <Building className="h-8 w-8 text-gray-600 dark:text-gray-400" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 rounded-xl p-6 border border-amber-200 dark:border-amber-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Coût moyen</p>
                    <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                      {Math.round(technicalCenters.reduce((acc, center) => acc + center.price, 0) / technicalCenters.length / 1000)}K
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                </div>
              </div>
            </div>

            {/* Centres techniques partenaires */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Centres Techniques Partenaires</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Réservez vos visites techniques en quelques clics
                </p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {technicalCenters.map(center => (
                    <div key={center.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">{center.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{center.address}</p>
                          {center.certified && (
                            <div className="flex items-center mt-2">
                              <Badge className="h-4 w-4 text-green-600 mr-1" />
                              <span className="text-xs text-green-600 font-medium">Centre agréé</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium ml-1">{center.rating}</span>
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Prix</span>
                          <span className="font-semibold text-gray-900 dark:text-white">{(center.price / 1000).toFixed(0)}K CFA</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Durée</span>
                          <span className="font-semibold text-gray-900 dark:text-white">{center.duration} min</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Services</p>
                        <div className="flex flex-wrap gap-1">
                          {center.services.map(service => (
                            <span key={service} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Prochains créneaux</p>
                        <div className="space-y-1">
                          {center.availableSlots.slice(0, 2).map(slot => {
                            const date = new Date(slot);
                            return (
                              <div key={slot} className="text-sm text-gray-700 dark:text-gray-300">
                                {date.toLocaleDateString('fr-FR')} à {date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setSelectedCenter(center);
                            setShowBookingModal(true);
                          }}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                        >
                          Réserver
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                          <Phone className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                          <MapPin className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Calendrier des visites */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Planification des Visites</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Statut et programmation pour chaque véhicule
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
                        Dernière visite
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Prochaine échéance
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Centre recommandé
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {mockVehiclesList.map((vehicle) => {
                      const visit = technicalVisits[vehicle.plaque];
                      if (!visit) return null;
                      
                      return (
                        <tr key={vehicle.plaque} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg mr-3">
                                <Truck className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  {vehicle.plaque}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {vehicle.modele}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {visit.lastVisit.toLocaleDateString('fr-FR')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {visit.status === 'scheduled' && visit.scheduledDate ? 
                              visit.scheduledDate.toLocaleDateString('fr-FR') : 
                              visit.nextDue.toLocaleDateString('fr-FR')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              visit.status === 'ok' 
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                                : visit.status === 'scheduled'
                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
                                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                            }`}>
                              {visit.status === 'ok' ? 'À jour' : 
                               visit.status === 'scheduled' ? 'Programmée' : 'À programmer'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900 dark:text-white">
                              {visit.status === 'scheduled' && visit.scheduledCenter ? 
                                visit.scheduledCenter.name : 
                                visit.center.name}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {((visit.status === 'scheduled' && visit.scheduledCenter ? 
                                visit.scheduledCenter.price : 
                                visit.center.price) / 1000).toFixed(0)}K CFA
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button 
                                onClick={() => {
                                  setSelectedVehicleForBooking(vehicle.plaque);
                                  setShowBookingModal(true);
                                }}
                                className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              >
                                Programmer
                              </button>
                              <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">
                                Voir centres
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Modal des recommandations d'assurance */}
        {showRecommendations && selectedVehicle && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Recommandations Assurance - {selectedVehicle}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Offres personnalisées basées sur votre profil de conduite
                    </p>
                  </div>
                  <button 
                    onClick={() => setShowRecommendations(false)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                  >
                    <XCircle className="h-5 w-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Score de conduite */}
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-blue-900 dark:text-blue-100">Score de Conduite</h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        Basé sur vos données télématiques et historique
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                        {calculateDrivingScore(selectedVehicle)}/100
                      </div>
                      <div className="text-sm text-blue-600 dark:text-blue-400">
                        {calculateDrivingScore(selectedVehicle) >= 85 ? 'Excellent' : 
                         calculateDrivingScore(selectedVehicle) >= 70 ? 'Bon' : 'À améliorer'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Offres recommandées */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {getInsuranceRecommendations(selectedVehicle).map((recommendation, index) => (
                    <div key={recommendation.id} className={`relative border-2 rounded-xl p-6 ${
                      index === 0 
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                        : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                    }`}>
                      {index === 0 && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                            Recommandé
                          </span>
                        </div>
                      )}

                      <div className="text-center mb-4">
                        <div className="flex items-center justify-center mb-2">
                          {isImageLogo(recommendation.logo) ? (
                            <img 
                              src={recommendation.logo} 
                              alt={recommendation.name}
                              className="w-16 h-16 object-contain"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'block';
                              }}
                            />
                          ) : null}
                          <div className={`text-2xl ${isImageLogo(recommendation.logo) ? 'hidden' : 'block'}`}>
                            {isImageLogo(recommendation.logo) ? (
                              getFallbackEmoji(recommendation.id)
                            ) : recommendation.logo}
                          </div>
                        </div>
                        <h5 className="font-semibold text-gray-900 dark:text-white">{recommendation.name}</h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{recommendation.speciality}</p>
                        <div className="flex items-center justify-center mt-2">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium ml-1">{recommendation.rating}</span>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {(recommendation.adjustedPrice / 1000).toFixed(0)}K CFA
                          </div>
                          {recommendation.savings > 0 && (
                            <div className="text-sm text-green-600 dark:text-green-400">
                              Économie : {(recommendation.savings / 1000).toFixed(0)}K CFA
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Réduction :</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {(recommendation.discountRate * 100).toFixed(0)}%
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Traitement :</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {recommendation.processingTime}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Couvertures incluses</p>
                        <div className="space-y-1">
                          {recommendation.coverage.slice(0, 3).map(cover => (
                            <div key={cover} className="flex items-center text-sm">
                              <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                              <span className="text-gray-700 dark:text-gray-300">{cover}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <button 
                          onClick={() => setSelectedInsurer(recommendation)}
                          className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                            index === 0
                              ? 'bg-green-600 hover:bg-green-700 text-white'
                              : 'bg-blue-600 hover:bg-blue-700 text-white'
                          }`}
                        >
                          Souscrire en 1 clic
                        </button>
                        <button className="w-full py-2 px-4 rounded-lg font-medium text-sm border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                          Voir détails
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal de souscription */}
        {selectedInsurer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Confirmation de Souscription
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {selectedInsurer.name} - {selectedVehicle}
                </p>
              </div>

              <div className="p-6">
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Prime annuelle :</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {(selectedInsurer.adjustedPrice / 1000).toFixed(0)}K CFA
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Économie réalisée :</span>
                    <span className="font-semibold text-green-600">
                      {(selectedInsurer.savings / 1000).toFixed(0)}K CFA
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Délai d'activation :</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {selectedInsurer.processingTime}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      // Supprimer la notification d'assurance correspondante
                      setNotifications(prev => prev.filter(n => n.vehicleId !== selectedVehicle || n.type !== 'insurance'));
                      
                      // Mettre à jour le statut de l'assurance
                      setVehicleInsurances(prev => ({
                        ...prev,
                        [selectedVehicle]: {
                          ...prev[selectedVehicle],
                          status: 'active',
                          expirationDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 an
                          insurer: selectedInsurer,
                          premium: selectedInsurer.adjustedPrice
                        }
                      }));
                      
                      showSuccess(
                        'Souscription Confirmée ! 🎉',
                        `Votre souscription avec ${selectedInsurer.name} a été initiée avec succès. Vous recevrez un email de confirmation avec tous les détails dans quelques minutes.`,
                        'insurance'
                      );
                      setSelectedInsurer(null);
                      setShowRecommendations(false);
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    Confirmer la souscription
                  </button>
                  <button 
                    onClick={() => setSelectedInsurer(null)}
                    className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal de renouvellement d'assurance */}
        {showRenewalModal && selectedVehicleForRenewal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Renouvellement d'Assurance
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Véhicule : {selectedVehicleForRenewal}
                </p>
              </div>

              <div className="p-6">
                <div className="space-y-4 mb-6">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                      Options de Renouvellement
                    </h4>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input type="radio" name="renewal" defaultChecked className="mr-2" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          Renouvellement automatique avec même assureur
                        </span>
                      </label>
                      <label className="flex items-center">
                        <input type="radio" name="renewal" className="mr-2" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          Comparer et choisir une nouvelle offre
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Économie potentielle :</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        Jusqu'à 150K CFA
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      // Rediriger vers les recommandations
                      setSelectedVehicle(selectedVehicleForRenewal);
                      setShowRecommendations(true);
                      setShowRenewalModal(false);
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    Voir les Offres
                  </button>
                  <button 
                    onClick={() => setShowRenewalModal(false)}
                    className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal de réservation de visite technique */}
        {showBookingModal && (selectedVehicleForBooking || selectedCenter) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Réservation Visite Technique
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {selectedVehicleForBooking ? `Véhicule : ${selectedVehicleForBooking}` : 
                   selectedCenter ? `Centre : ${selectedCenter.name}` : ''}
                </p>
              </div>

              <div className="p-6">
                {/* Sélection du véhicule si pas encore sélectionné */}
                {!selectedVehicleForBooking && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sélectionner un véhicule
                    </label>
                    <select 
                      onChange={(e) => setSelectedVehicleForBooking(e.target.value)}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">Choisir un véhicule...</option>
                      {mockVehiclesList.map(vehicle => (
                        <option key={vehicle.plaque} value={vehicle.plaque}>
                          {vehicle.plaque} - {vehicle.modele}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Centres disponibles */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                    Centres disponibles
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {technicalCenters.map(center => (
                      <div key={center.id} className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedCenter?.id === center.id 
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                      onClick={() => setSelectedCenter(center)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-semibold text-gray-900 dark:text-white">
                            {center.name}
                          </h5>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                            <span className="text-sm">{center.rating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {center.address}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {(center.price / 1000).toFixed(0)}K CFA
                          </span>
                          <span className="text-sm text-gray-500">
                            {center.duration} min
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Créneaux horaires */}
                {selectedCenter && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                      Créneaux disponibles
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedCenter.availableSlots.map(slot => {
                        const date = new Date(slot);
                        return (
                          <div key={slot} className="p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-medium text-gray-900 dark:text-white">
                                  {date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                  {date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                </div>
                              </div>
                              <div className="flex items-center text-green-600 dark:text-green-400">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                <span className="text-sm">Disponible</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Résumé de la réservation */}
                {selectedCenter && selectedVehicleForBooking && (
                  <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                      Résumé de la réservation
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Véhicule :</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {selectedVehicleForBooking}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Centre :</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {selectedCenter.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Prix :</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {(selectedCenter.price / 1000).toFixed(0)}K CFA
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Durée :</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {selectedCenter.duration} minutes
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-3">
                                     <button 
                     onClick={() => {
                       if (selectedCenter && selectedVehicleForBooking) {
                         // Supprimer la notification correspondante
                         setNotifications(prev => prev.filter(n => n.vehicleId !== selectedVehicleForBooking || n.type !== 'technical'));
                         
                         // Mettre à jour le statut de la visite technique
                         setTechnicalVisits(prev => ({
                           ...prev,
                           [selectedVehicleForBooking]: {
                             ...prev[selectedVehicleForBooking],
                             status: 'scheduled',
                             scheduledDate: new Date(selectedCenter.availableSlots[0]),
                             scheduledCenter: selectedCenter
                           }
                         }));
                         
                         showSuccess(
                           'Réservation Confirmée ! 🔧',
                           `Votre visite technique pour le véhicule ${selectedVehicleForBooking} est programmée au ${selectedCenter.name}. Vous recevrez un SMS de confirmation avec tous les détails.`,
                           'booking'
                         );
                         setShowBookingModal(false);
                         setSelectedVehicleForBooking(null);
                         setSelectedCenter(null);
                       } else {
                         showSuccess(
                           'Information Manquante ⚠️',
                           'Veuillez sélectionner un centre technique et un véhicule avant de confirmer la réservation.',
                           'warning'
                         );
                       }
                     }}
                     className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
                     disabled={!selectedCenter || !selectedVehicleForBooking}
                   >
                     Confirmer la réservation
                   </button>
                  <button 
                    onClick={() => {
                      setShowBookingModal(false);
                      setSelectedVehicleForBooking(null);
                      setSelectedCenter(null);
                    }}
                    className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-3 px-4 rounded-lg transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
                         </div>
           </div>
         )}

         {/* Modal de succès moderne */}
         {showSuccessModal && (
           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
             <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full modal-enter shadow-2xl">
               <div className="p-8 text-center">
                 {/* Icône animée */}
                 <div className="mb-6 flex justify-center">
                   <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl ${
                     successIcon === 'success' 
                       ? 'bg-green-100 dark:bg-green-900/30' 
                       : successIcon === 'insurance'
                       ? 'bg-blue-100 dark:bg-blue-900/30'
                       : successIcon === 'booking'
                       ? 'bg-orange-100 dark:bg-orange-900/30'
                       : 'bg-yellow-100 dark:bg-yellow-900/30'
                   } animate-bounce`}>
                     {successIcon === 'success' && (
                       <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
                     )}
                     {successIcon === 'insurance' && (
                       <Shield className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                     )}
                     {successIcon === 'booking' && (
                       <Calendar className="h-10 w-10 text-orange-600 dark:text-orange-400" />
                     )}
                     {successIcon === 'warning' && (
                       <AlertTriangle className="h-10 w-10 text-yellow-600 dark:text-yellow-400" />
                     )}
                   </div>
                 </div>

                 {/* Titre */}
                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                   {successTitle}
                 </h3>

                 {/* Message */}
                 <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                   {successMessage}
                 </p>

                 {/* Bouton de fermeture */}
                 <button
                   onClick={() => setShowSuccessModal(false)}
                   className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-opacity-50 ${
                     successIcon === 'success' 
                       ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 focus:ring-green-400' 
                       : successIcon === 'insurance'
                       ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:ring-blue-400'
                       : successIcon === 'booking'
                       ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 focus:ring-orange-400'
                       : 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 focus:ring-yellow-400'
                   }`}
                 >
                   <div className="flex items-center justify-center space-x-2">
                     <span>Parfait !</span>
                     <CheckCircle className="h-5 w-5" />
                   </div>
                 </button>

                 {/* Effet de confettis pour les succès */}
                 {(successIcon === 'success' || successIcon === 'insurance' || successIcon === 'booking') && (
                   <div className="absolute inset-0 pointer-events-none">
                     <div className="absolute top-4 left-4 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                     <div className="absolute top-6 right-6 w-1 h-1 bg-green-400 rounded-full animate-ping animation-delay-100"></div>
                     <div className="absolute bottom-8 left-8 w-1 h-1 bg-blue-400 rounded-full animate-ping animation-delay-200"></div>
                     <div className="absolute bottom-6 right-4 w-2 h-2 bg-purple-400 rounded-full animate-ping animation-delay-300"></div>
                   </div>
                 )}
               </div>
             </div>
           </div>
         )}
       </div>
     </div>
   );
 };

export default Services; 