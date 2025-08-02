// Mock data for the fleet management dashboard
export const mockStats = {
  online: 12,
  offline: 3,
  expired: 1,
  noData: 0
};

export const mockPriorityObjects = [
  { id: 1, name: 'CX3 ROUGE', status: 'priority', lastUpdate: '2024-01-15 10:30' },
  { id: 2, name: 'TRUCK 001', status: 'warning', lastUpdate: '2024-01-15 09:15' },
  { id: 3, name: 'VAN 205', status: 'normal', lastUpdate: '2024-01-15 08:45' }
];

export const mockVehicles = [
  {
    id: 1,
    name: 'Véhicule 001',
    temps: '2h 30m',
    statut: 'En ligne',
    vitesse: '65 km/h',
    allumage: 'ON',
    energie: '78%',
    gps: 'Actif',
    reseau: '4G',
    immobilise: 'Non',
    parking: 'Non',
    emplacement: 'Dakar, Sénégal',
    lat: 14.7167,
    lng: -17.4441
  },
  {
    id: 2,
    name: 'Véhicule 002',
    temps: '45m',
    statut: 'Hors ligne',
    vitesse: '0 km/h',
    allumage: 'OFF',
    energie: '45%',
    gps: 'Inactif',
    reseau: 'Aucun',
    immobilise: 'Oui',
    parking: 'Oui',
    emplacement: 'Pikine, Sénégal',
    lat: 14.7549,
    lng: -17.3915
  },
  {
    id: 3,
    name: 'Véhicule 003',
    temps: '1h 15m',
    statut: 'En mouvement',
    vitesse: '45 km/h',
    allumage: 'ON',
    energie: '92%',
    gps: 'Actif',
    reseau: '3G',
    immobilise: 'Non',
    parking: 'Non',
    emplacement: 'Guédiawaye, Sénégal',
    lat: 14.7731,
    lng: -17.4021
  }
];

export const statusData = [
  { name: 'En Mouvement', value: 1, color: '#10B981' },
  { name: 'Inactif', value: 2, color: '#F59E0B' },
  { name: 'Arrêté', value: 10, color: '#EF4444' },
  { name: 'Hors ligne', value: 3, color: '#6366F1' }
];

export const getStatusColor = (status) => {
  if (!status) return 'bg-gray-100 text-gray-800';
  
  switch (status.toLowerCase()) {
    case 'en ligne':
    case 'en mouvement':
      return 'bg-green-100 text-green-800';
    case 'hors ligne':
      return 'bg-red-100 text-red-800';
    case 'arrêté':
    case 'inactif':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getEnergyColor = (energy) => {
  const percentage = parseInt(energy);
  if (percentage > 70) return 'text-green-600';
  if (percentage > 30) return 'text-yellow-600';
  return 'text-red-600';
};

// Mock data pour la page des véhicules
export const mockVehiclesList = [
  {
    id: 1,
    plaque: 'DK-2589-AB',
    statut: 'Actif',
    modules: {
      gps: true,
      maintenance: true,
      carburant: false,
      surveillance: true
    },
    dateFinAbonnement: '2024-12-15',
    proprietaire: 'Transport Express',
    modele: 'Toyota Hilux 2022'
  },
  {
    id: 2,
    plaque: 'DK-1234-CD',
    statut: 'Inactif',
    modules: {
      gps: true,
      maintenance: false,
      carburant: true,
      surveillance: false
    },
    dateFinAbonnement: '2024-08-30',
    proprietaire: 'Logistics Pro',
    modele: 'Nissan Navara 2021'
  },
  {
    id: 3,
    plaque: 'DK-5678-EF',
    statut: 'Maintenance',
    modules: {
      gps: true,
      maintenance: true,
      carburant: true,
      surveillance: true
    },
    dateFinAbonnement: '2025-03-22',
    proprietaire: 'Fleet Solutions',
    modele: 'Ford Ranger 2023'
  },
  {
    id: 4,
    plaque: 'DK-9012-GH',
    statut: 'Expiré',
    modules: {
      gps: false,
      maintenance: false,
      carburant: false,
      surveillance: false
    },
    dateFinAbonnement: '2024-01-10',
    proprietaire: 'City Delivery',
    modele: 'Isuzu D-Max 2020'
  },
  {
    id: 5,
    plaque: 'DK-3456-IJ',
    statut: 'Actif',
    modules: {
      gps: true,
      maintenance: true,
      carburant: true,
      surveillance: false
    },
    dateFinAbonnement: '2024-11-08',
    proprietaire: 'Rapid Transport',
    modele: 'Mitsubishi L200 2022'
  }
];

export const moduleLabels = {
  gps: 'GPS Tracking',
  maintenance: 'Maintenance',
  carburant: 'Gestion Carburant',
  surveillance: 'Surveillance'
};

// Données de maintenance
export const maintenanceStats = {
  totalVehicles: 15,
  enMaintenance: 3,
  maintenancesPrevues: 8,
  maintenancesRetard: 2,
  coutMensuel: 850000,
  prochaineMaintenance: 'Dans 5 jours',
  techniciens: {
    total: 6,
    disponibles: 4,
    enIntervention: 2
  }
};

export const maintenanceRecords = [
  {
    id: 1,
    vehicule: 'DK-1234-AB',
    marque: 'Toyota',
    modele: 'Hilux',
    type: 'preventive',
    intervention: 'Vidange + Filtres',
    statut: 'planifiee',
    priorite: 'normale',
    datePrevue: '2024-01-25',
    technicien: 'Papa Seck',
    cout: 75000,
    kilometrage: 15000,
    commentaires: 'Vidange moteur et changement des filtres à air et huile',
    dureeEstimee: '2h'
  },
  {
    id: 2,
    vehicule: 'DK-5678-CD',
    marque: 'Ford',
    modele: 'Transit',
    type: 'curative',
    intervention: 'Réparation freins',
    statut: 'en_cours',
    priorite: 'urgente',
    datePrevue: '2024-01-20',
    technicien: 'Mamadou Diop',
    cout: 120000,
    kilometrage: 32000,
    commentaires: 'Plaquettes et disques de frein à remplacer',
    dureeEstimee: '4h'
  },
  {
    id: 3,
    vehicule: 'DK-9012-EF',
    marque: 'Nissan',
    modele: 'Navara',
    type: 'preventive',
    intervention: 'Révision complète',
    statut: 'terminee',
    priorite: 'normale',
    datePrevue: '2024-01-15',
    technicien: 'Ousmane Fall',
    cout: 95000,
    kilometrage: 45000,
    commentaires: 'Révision générale - tous les contrôles effectués',
    dureeEstimee: '3h'
  },
  {
    id: 4,
    vehicule: 'DK-3456-GH',
    marque: 'Isuzu',
    modele: 'D-Max',
    type: 'curative',
    intervention: 'Réparation climatisation',
    statut: 'retard',
    priorite: 'normale',
    datePrevue: '2024-01-18',
    technicien: 'Ibrahima Sy',
    cout: 65000,
    kilometrage: 28000,
    commentaires: 'Problème de refroidissement - compresseur défaillant',
    dureeEstimee: '2h'
  }
];

export const techniciens = [
  {
    id: 1,
    nom: 'Papa Seck',
    prenom: 'Papa',
    specialite: 'Mécanique générale',
    statut: 'disponible',
    telephone: '77 123 45 67',
    email: 'papa.seck@maintenance.sn',
    note: 4.8,
    interventions: 45,
    photo: '/api/placeholder/150/150'
  },
  {
    id: 2,
    nom: 'Mamadou Diop',
    prenom: 'Mamadou',
    specialite: 'Système de freinage',
    statut: 'en_intervention',
    telephone: '77 234 56 78',
    email: 'mamadou.diop@maintenance.sn',
    note: 4.9,
    interventions: 38,
    photo: '/api/placeholder/150/150'
  },
  {
    id: 3,
    nom: 'Ousmane Fall',
    prenom: 'Ousmane',
    specialite: 'Électricité automobile',
    statut: 'disponible',
    telephone: '77 345 67 89',
    email: 'ousmane.fall@maintenance.sn',
    note: 4.7,
    interventions: 52,
    photo: '/api/placeholder/150/150'
  },
  {
    id: 4,
    nom: 'Ibrahima Sy',
    prenom: 'Ibrahima',
    specialite: 'Climatisation',
    statut: 'repos',
    telephone: '77 456 78 90',
    email: 'ibrahima.sy@maintenance.sn',
    note: 4.6,
    interventions: 29,
    photo: '/api/placeholder/150/150'
  }
];

// Mock data pour les chauffeurs avec système de courses
export const drivers = [
  {
    id: 1,
    nom: 'Diallo',
    prenom: 'Ibrahima',
    telephone: '+221 77 123 4567',
    email: 'ibrahima.diallo@email.com',
    adresse: 'Médina, Dakar',
    dateNaissance: '1985-03-15',
    photo: '/api/placeholder/150/150',
    statut: 'en_course',
    vehiculeAssocie: 'DK-2589-AB',
    
    // Course actuelle
    courseActuelle: {
      id: 1,
      type: 'livraison',
      destination: 'Pharmacie Centrale - Plateau',
      objet: 'Livraison de médicaments urgents',
      heureDebut: '2024-01-15T09:00:00Z',
      commentaires: 'Contacter Dr. Sow à l\'arrivée',
      priorite: 'urgente',
      statut: 'en_cours',
      createdAt: '2024-01-15T08:45:00Z'
    },
    
    // Permis et certifications
    permis: {
      numero: 'P001234567',
      dateExpiration: '2026-03-15',
      categories: ['B', 'C'],
      statut: 'valide'
    },
    
    certifications: [
      {
        type: 'FIMO',
        dateObtention: '2020-01-10',
        dateExpiration: '2025-01-10',
        statut: 'valide'
      },
      {
        type: 'FCO',
        dateObtention: '2022-06-15',
        dateExpiration: '2027-06-15',
        statut: 'valide'
      }
    ],
    
    // Données de performance
    performance: {
      note: 4.8,
      nombreCourses: 245,
      consommationMoyenne: 8.5,
      infractions: 1,
      ecoConduite: 87,
      heuresTravail: 1840,
      ponctualite: 95
    },
    
    // Données récentes
    derniereCourse: '2024-01-15T14:30:00Z',
    dernierePosition: {
      lat: 14.6937,
      lng: -17.4441,
      timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
    }
  },
  {
    id: 2,
    nom: 'Ndiaye',
    prenom: 'Fatou',
    telephone: '+221 70 987 6543',
    email: 'fatou.ndiaye@email.com',
    adresse: 'Parcelles Assainies, Dakar',
    dateNaissance: '1990-07-22',
    photo: '/api/placeholder/150/150',
    statut: 'disponible',
    vehiculeAssocie: 'DK-1234-CD',
    
    // Permis et certifications
    permis: {
      numero: 'P002345678',
      dateExpiration: '2025-07-22',
      categories: ['B'],
      statut: 'valide'
    },
    
    certifications: [
      {
        type: 'FIMO',
        dateObtention: '2021-03-15',
        dateExpiration: '2026-03-15',
        statut: 'valide'
      }
    ],
    
    // Données de performance
    performance: {
      note: 4.6,
      nombreCourses: 189,
      consommationMoyenne: 7.8,
      infractions: 0,
      ecoConduite: 92,
      heuresTravail: 1456,
      ponctualite: 98
    },
    
    // Données récentes
    derniereCourse: '2024-01-14T16:45:00Z',
    dernierePosition: {
      lat: 14.7731,
      lng: -17.4021,
      timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString()
    }
  },
  {
    id: 3,
    nom: 'Sow',
    prenom: 'Mamadou',
    telephone: '+221 76 555 1234',
    email: 'mamadou.sow@email.com',
    adresse: 'Guédiawaye, Dakar',
    dateNaissance: '1988-12-03',
    photo: '/api/placeholder/150/150',
    statut: 'en_mission',
    vehiculeAssocie: 'DK-5678-EF',
    
    // Mission actuelle
    courseActuelle: {
      id: 2,
      type: 'transport_officiel',
      destination: 'Ministère de la Santé',
      objet: 'Transport du Directeur Général pour réunion ministérielle',
      heureDebut: '2024-01-15T10:30:00Z',
      commentaires: 'Demander M. Diop, stand 45',
      priorite: 'urgente',
      statut: 'en_cours',
      createdAt: '2024-01-15T10:15:00Z',
      // Champs spécifiques aux missions
      organisation: 'Ministère de la Santé',
      dureeEstimee: 'Demi-journée',
      equipement: 'Véhicule officiel, documents confidentiels',
      isMission: true
    },
    
    // Permis et certifications
    permis: {
      numero: 'P003456789',
      dateExpiration: '2027-12-03',
      categories: ['B', 'C', 'D'],
      statut: 'valide'
    },
    
    certifications: [
      {
        type: 'FIMO',
        dateObtention: '2019-05-20',
        dateExpiration: '2024-05-20',
        statut: 'expire_bientot'
      },
      {
        type: 'FCO',
        dateObtention: '2021-08-10',
        dateExpiration: '2026-08-10',
        statut: 'valide'
      },
      {
        type: 'ADR',
        dateObtention: '2022-01-15',
        dateExpiration: '2027-01-15',
        statut: 'valide'
      }
    ],
    
    // Données de performance
    performance: {
      note: 4.9,
      nombreCourses: 312,
      consommationMoyenne: 9.2,
      infractions: 2,
      ecoConduite: 85,
      heuresTravail: 2150,
      ponctualite: 94
    },
    
    // Données récentes
    derniereCourse: '2024-01-15T10:30:00Z',
    dernierePosition: {
      lat: 14.6892,
      lng: -17.4382,
      timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString()
    }
  },
  {
    id: 4,
    nom: 'Fall',
    prenom: 'Aminata',
    telephone: '+221 78 246 8135',
    email: 'aminata.fall@email.com',
    adresse: 'Pikine, Dakar',
    dateNaissance: '1992-04-18',
    photo: '/api/placeholder/150/150',
    statut: 'disponible',
    vehiculeAssocie: 'DK-3456-IJ',
    
    // Permis et certifications
    permis: {
      numero: 'P004567890',
      dateExpiration: '2026-04-18',
      categories: ['B', 'C'],
      statut: 'valide'
    },
    
    certifications: [
      {
        type: 'FIMO',
        dateObtention: '2022-09-12',
        dateExpiration: '2027-09-12',
        statut: 'valide'
      }
    ],
    
    // Données de performance
    performance: {
      note: 4.7,
      nombreCourses: 156,
      consommationMoyenne: 8.1,
      infractions: 0,
      ecoConduite: 89,
      heuresTravail: 1234,
      ponctualite: 97
    },
    
    // Données récentes
    derniereCourse: '2024-01-13T15:20:00Z',
    dernierePosition: {
      lat: 14.7549,
      lng: -17.3915,
      timestamp: new Date(Date.now() - 120 * 60 * 1000).toISOString()
    }
  },
  {
    id: 5,
    nom: 'Ba',
    prenom: 'Ousmane',
    telephone: '+221 77 369 2580',
    email: 'ousmane.ba@email.com',
    adresse: 'Liberté 6, Dakar',
    dateNaissance: '1986-11-08',
    photo: '/api/placeholder/150/150',
    statut: 'repos',
    vehiculeAssocie: null,
    
    // Permis et certifications
    permis: {
      numero: 'P005678901',
      dateExpiration: '2025-11-08',
      categories: ['B'],
      statut: 'expire_bientot'
    },
    
    certifications: [],
    
    // Données de performance
    performance: {
      note: 4.3,
      nombreCourses: 98,
      consommationMoyenne: 8.7,
      infractions: 3,
      ecoConduite: 78,
      heuresTravail: 892,
      ponctualite: 89
    },
    
    // Données récentes
    derniereCourse: '2024-01-10T11:15:00Z',
    dernierePosition: {
      lat: 14.7167,
      lng: -17.4441,
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    }
  }
];

// Statistiques des chauffeurs
export const driversStats = {
  total: drivers.length,
  actifs: drivers.filter(d => d.statut === 'disponible' || d.statut === 'en_course' || d.statut === 'en_mission').length,
  enCourse: drivers.filter(d => d.statut === 'en_course').length,
  enMission: drivers.filter(d => d.statut === 'en_mission').length,
  disponibles: drivers.filter(d => d.statut === 'disponible').length,
  repos: drivers.filter(d => d.statut === 'repos').length,
  alertes: drivers.filter(d => 
    d.permis.statut === 'expire_bientot' || 
    d.certifications.some(c => c.statut === 'expire_bientot')
  ).length,
  noteMoyenne: (drivers.reduce((sum, d) => sum + d.performance.note, 0) / drivers.length).toFixed(1)
};

// Utilitaires pour les courses
export const courseTypes = {
  livraison: { label: 'Livraison', icon: 'Truck', color: 'blue' },
  recuperation: { label: 'Récupération', icon: 'Package', color: 'green' },
  deplacement: { label: 'Déplacement', icon: 'Navigation', color: 'purple' }
};

export const coursePriorities = {
  normale: { label: 'Normale', color: 'gray' },
  urgente: { label: 'Urgente', color: 'red' }
};

export const driverStatuses = {
  disponible: { label: 'Disponible', color: 'green' },
  en_course: { label: 'En course', color: 'blue' },
  en_mission: { label: 'En mission', color: 'purple' },
  repos: { label: 'Repos', color: 'gray' }
}; 