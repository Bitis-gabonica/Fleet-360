// Simulation temps réel pour les véhicules
export class RealTimeSimulation {
  constructor() {
    this.vehicles = [];
    this.listeners = [];
    this.intervalId = null;
    this.isRunning = false;
  }

  // Coordonnées de points d'intérêt à Dakar
  static DAKAR_POINTS = [
    { lat: 14.7167, lng: -17.4441, name: "Centre-ville" },
    { lat: 14.6928, lng: -17.4467, name: "Plateau" },
    { lat: 14.7355, lng: -17.4854, name: "Yoff" },
    { lat: 14.6692, lng: -17.4423, name: "Medina" },
    { lat: 14.7469, lng: -17.4672, name: "Ouakam" },
    { lat: 14.7731, lng: -17.4978, name: "Ngor" },
    { lat: 14.7047, lng: -17.4653, name: "Grand Dakar" },
    { lat: 14.6848, lng: -17.4634, name: "Fann" },
    { lat: 14.7156, lng: -17.4985, name: "Mermoz" },
    { lat: 14.6456, lng: -17.4374, name: "Rufisque" }
  ];

  // Initialiser les véhicules avec des routes simulées
  initializeVehicles(mockVehicles) {
    // Éviter la réinitialisation si déjà fait
    if (this.vehicles.length === 0) {
      this.vehicles = mockVehicles.map((vehicle, index) => ({
        ...vehicle,
        targetLat: vehicle.lat,
        targetLng: vehicle.lng,
        speed: this.getRandomSpeed(),
        direction: Math.random() * 360, // Direction en degrés
        route: this.generateRandomRoute(vehicle.lat, vehicle.lng),
        routeIndex: 0,
        lastUpdate: Date.now(),
        engine: Math.random() > 0.2, // 80% des véhicules ont le moteur allumé
        fuel: 50 + Math.random() * 50 // Carburant entre 50% et 100%
      }));
    }
  }

  // Générer une route aléatoire pour un véhicule
  generateRandomRoute(startLat, startLng) {
    const route = [{ lat: startLat, lng: startLng }];
    const numPoints = 3 + Math.floor(Math.random() * 4); // 3-6 points

    for (let i = 0; i < numPoints; i++) {
      const randomPoint = RealTimeSimulation.DAKAR_POINTS[
        Math.floor(Math.random() * RealTimeSimulation.DAKAR_POINTS.length)
      ];
      route.push({
        lat: randomPoint.lat + (Math.random() - 0.5) * 0.01, // Petite variation
        lng: randomPoint.lng + (Math.random() - 0.5) * 0.01
      });
    }

    return route;
  }

  // Générer une vitesse aléatoire réaliste
  getRandomSpeed() {
    const speedCategories = [
      { range: [0, 5], probability: 0.3, label: "Arrêté/Lent" },
      { range: [20, 40], probability: 0.4, label: "Ville" },
      { range: [50, 70], probability: 0.2, label: "Route" },
      { range: [80, 90], probability: 0.1, label: "Autoroute" }
    ];

    const rand = Math.random();
    let cumulative = 0;

    for (const category of speedCategories) {
      cumulative += category.probability;
      if (rand <= cumulative) {
        return category.range[0] + Math.random() * (category.range[1] - category.range[0]);
      }
    }

    return 30; // Valeur par défaut
  }

  // Calculer la distance entre deux points (en km)
  calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Rayon de la Terre en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  // Calculer la direction entre deux points
  calculateBearing(lat1, lng1, lat2, lng2) {
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;
    
    const y = Math.sin(dLng) * Math.cos(lat2Rad);
    const x = Math.cos(lat1Rad) * Math.sin(lat2Rad) - 
              Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLng);
    
    const bearing = Math.atan2(y, x) * 180 / Math.PI;
    return (bearing + 360) % 360;
  }

  // Mettre à jour la position d'un véhicule
  updateVehiclePosition(vehicle, deltaTime) {
    const target = vehicle.route[vehicle.routeIndex];
    if (!target) return vehicle;

    const distance = this.calculateDistance(vehicle.lat, vehicle.lng, target.lat, target.lng);
    
    // Si on est proche de la destination, passer au point suivant
    if (distance < 0.001) { // ~100m
      vehicle.routeIndex = (vehicle.routeIndex + 1) % vehicle.route.length;
      if (vehicle.routeIndex === 0) {
        // Générer une nouvelle route
        vehicle.route = this.generateRandomRoute(vehicle.lat, vehicle.lng);
        vehicle.routeIndex = 1;
      }
      return vehicle;
    }

    // Calculer le mouvement
    const speedKmH = vehicle.speed;
    const speedKmS = speedKmH / 3600; // km/s
    const moveDistance = speedKmS * (deltaTime / 1000); // distance à parcourir

    if (moveDistance > 0) {
      // Calculer la nouvelle position
      const bearing = this.calculateBearing(vehicle.lat, vehicle.lng, target.lat, target.lng);
      vehicle.direction = bearing;

      // Déplacement en coordonnées
      const R = 6371; // Rayon de la Terre en km
      const lat1 = vehicle.lat * Math.PI / 180;
      const lng1 = vehicle.lng * Math.PI / 180;
      const bearingRad = bearing * Math.PI / 180;

      const lat2 = Math.asin(
        Math.sin(lat1) * Math.cos(moveDistance / R) +
        Math.cos(lat1) * Math.sin(moveDistance / R) * Math.cos(bearingRad)
      );

      const lng2 = lng1 + Math.atan2(
        Math.sin(bearingRad) * Math.sin(moveDistance / R) * Math.cos(lat1),
        Math.cos(moveDistance / R) - Math.sin(lat1) * Math.sin(lat2)
      );

      vehicle.lat = lat2 * 180 / Math.PI;
      vehicle.lng = lng2 * 180 / Math.PI;
    }

    return vehicle;
  }

  // Mettre à jour le statut d'un véhicule
  updateVehicleStatus(vehicle) {
    const now = Date.now();
    
    // Changement de statut occasionnel (5% de chance)
    if (Math.random() < 0.05) {
      const statuses = ['En ligne', 'En mouvement', 'Déconnecté', 'Maintenance'];
      const weights = [0.3, 0.5, 0.15, 0.05]; // Probabilités
      
      const rand = Math.random();
      let cumulative = 0;
      for (let i = 0; i < statuses.length; i++) {
        cumulative += weights[i];
        if (rand <= cumulative) {
          vehicle.statut = statuses[i];
          break;
        }
      }
    }

    // Mettre à jour la vitesse selon le statut
    if (vehicle.statut === 'En ligne') {
      vehicle.speed = Math.random() * 10; // Vitesse faible (arrêté/parking)
      vehicle.vitesse = `${Math.round(vehicle.speed)} km/h`;
    } else if (vehicle.statut === 'En mouvement') {
      vehicle.speed = 20 + Math.random() * 50; // Vitesse normale
      vehicle.vitesse = `${Math.round(vehicle.speed)} km/h`;
    } else if (vehicle.statut === 'Déconnecté') {
      vehicle.speed = 0;
      vehicle.vitesse = "0 km/h";
      vehicle.engine = false;
    } else if (vehicle.statut === 'Maintenance') {
      vehicle.speed = 0;
      vehicle.vitesse = "0 km/h";
    }

    // Mettre à jour le carburant
    if (vehicle.engine && vehicle.speed > 0) {
      vehicle.fuel -= 0.01 + (vehicle.speed / 1000); // Consommation
      vehicle.fuel = Math.max(0, vehicle.fuel);
    }

    // Régénérer le carburant occasionnellement (station service)
    if (vehicle.fuel < 20 && Math.random() < 0.02) {
      vehicle.fuel = 90 + Math.random() * 10; // Faire le plein
    }

    vehicle.energie = `${Math.round(vehicle.fuel)}%`;

    // Mettre à jour l'emplacement (approximatif)
    const locations = [
      "Centre-ville Dakar", "Plateau", "Medina", "Yoff", "Ouakam", 
      "Ngor", "Grand Dakar", "Fann", "Mermoz", "Rufisque",
      "Corniche", "Point E", "Sacré-Cœur", "Almadies"
    ];
    
    if (Math.random() < 0.1) { // 10% de chance de changer de zone
      vehicle.emplacement = locations[Math.floor(Math.random() * locations.length)];
    }

    vehicle.lastUpdate = now;
    return vehicle;
  }

  // Démarrer la simulation
  start(updateInterval = 2000) { // 2 secondes par défaut
    if (this.isRunning) return;

    this.isRunning = true;
    this.intervalId = setInterval(() => {
      const now = Date.now();
      
      this.vehicles = this.vehicles.map(vehicle => {
        const deltaTime = now - vehicle.lastUpdate;
        
        // Mettre à jour la position
        const updatedVehicle = this.updateVehiclePosition(vehicle, deltaTime);
        
        // Mettre à jour le statut
        return this.updateVehicleStatus(updatedVehicle);
      });

      // Notifier tous les listeners
      this.listeners.forEach(callback => callback(this.vehicles));
    }, updateInterval);
  }

  // Arrêter la simulation
  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  // Ajouter un listener pour les mises à jour
  addListener(callback) {
    this.listeners.push(callback);
  }

  // Supprimer un listener
  removeListener(callback) {
    this.listeners = this.listeners.filter(cb => cb !== callback);
  }

  // Obtenir les véhicules actuels
  getVehicles() {
    return this.vehicles;
  }

  // Changer l'intervalle de mise à jour
  setUpdateInterval(interval) {
    if (this.isRunning) {
      this.stop();
      this.start(interval);
    }
  }
}

// Instance globale
export const realTimeSimulation = new RealTimeSimulation(); 