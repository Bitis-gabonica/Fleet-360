// Parser pour les données télématiques GPS
export class GPSParser {
  static parseGPSData(rawData) {
    try {
      // Nettoyer les données et extraire les trames valides
      const lines = rawData.split('\n').filter(line => line.trim());
      const parsedData = [];

      for (const line of lines) {
        // Chercher les patterns de données GPS
        const gpsMatch = line.match(/(\d+),V1,(\d+),([AV]),([\d.]+),([NS]),([\d.]+),([EW]),([\d.]+),(\d+),(\d+),([^,]+),(\d+),(\d+),(\d+),(\d+)/);
        
        if (gpsMatch) {
          const [
            , vehicleId, timestamp, status, 
            latitude, latDirection, longitude, lngDirection,
            speed, heading, date, 
            , signal, , battery, 
          ] = gpsMatch;

          // Convertir les coordonnées NMEA en décimal
          const lat = this.convertNMEAToDecimal(latitude, latDirection);
          const lng = this.convertNMEAToDecimal(longitude, lngDirection);

          // Convertir le timestamp en heure lisible
          const time = this.parseTimestamp(timestamp);

          const dataPoint = {
            vehicleId: vehicleId,
            timestamp: new Date(),
            time: time,
            status: status === 'A' ? 'active' : 'invalid',
            position: {
              latitude: lat,
              longitude: lng
            },
            speed: parseFloat(speed), // km/h
            heading: parseInt(heading), // degrés
            signal: parseInt(signal),
            battery: parseInt(battery),
            date: date,
            isValid: status === 'A' && lat !== 0 && lng !== 0
          };

          parsedData.push(dataPoint);
        }
      }

      return parsedData;
    } catch (error) {
      console.error('Erreur parsing GPS:', error);
      return [];
    }
  }

  // Convertir les coordonnées NMEA (DDMM.MMMM) en décimal
  static convertNMEAToDecimal(coordinate, direction) {
    if (!coordinate || coordinate === '0000.0000') return 0;

    const degrees = parseInt(coordinate.substring(0, coordinate.indexOf('.') - 2));
    const minutes = parseFloat(coordinate.substring(coordinate.indexOf('.') - 2));
    
    let decimal = degrees + (minutes / 60);
    
    // Ajuster selon la direction
    if (direction === 'S' || direction === 'W') {
      decimal = -decimal;
    }
    
    return decimal;
  }

  // Parser le timestamp HHMMSS
  static parseTimestamp(timestamp) {
    if (timestamp.length !== 6) return 'Invalid';
    
    const hours = timestamp.substring(0, 2);
    const minutes = timestamp.substring(2, 4);
    const seconds = timestamp.substring(4, 6);
    
    return `${hours}:${minutes}:${seconds}`;
  }

  // Calculer la distance entre deux points
  static calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Rayon de la Terre en km
    const dLat = this.toRadians(lat2 - lat1);
    const dLng = this.toRadians(lng2 - lng1);
    
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distance en km
  }

  static toRadians(degrees) {
    return degrees * (Math.PI / 180);
  }

  // Détecter les événements (arrêt, démarrage, etc.)
  static detectEvents(dataPoints) {
    const events = [];
    
    for (let i = 1; i < dataPoints.length; i++) {
      const current = dataPoints[i];
      const previous = dataPoints[i - 1];
      
      // Démarrage du véhicule
      if (previous.speed === 0 && current.speed > 0) {
        events.push({
          type: 'start',
          timestamp: current.timestamp,
          position: current.position,
          message: 'Véhicule démarré'
        });
      }
      
      // Arrêt du véhicule
      if (previous.speed > 0 && current.speed === 0) {
        events.push({
          type: 'stop',
          timestamp: current.timestamp,
          position: current.position,
          message: 'Véhicule arrêté'
        });
      }
      
      // Excès de vitesse (exemple: >50 km/h)
      if (current.speed > 50) {
        events.push({
          type: 'speeding',
          timestamp: current.timestamp,
          position: current.position,
          speed: current.speed,
          message: `Excès de vitesse: ${current.speed} km/h`
        });
      }
    }
    
    return events;
  }

  // Générer des statistiques de trajet
  static generateTripStats(dataPoints) {
    if (dataPoints.length < 2) return null;

    const validPoints = dataPoints.filter(p => p.isValid);
    if (validPoints.length < 2) return null;

    const startPoint = validPoints[0];
    const endPoint = validPoints[validPoints.length - 1];
    
    // Calculer la distance totale
    let totalDistance = 0;
    for (let i = 1; i < validPoints.length; i++) {
      const prev = validPoints[i - 1];
      const curr = validPoints[i];
      totalDistance += this.calculateDistance(
        prev.position.latitude, prev.position.longitude,
        curr.position.latitude, curr.position.longitude
      );
    }

    // Calculer les vitesses
    const speeds = validPoints.map(p => p.speed).filter(s => s > 0);
    const maxSpeed = Math.max(...speeds);
    const avgSpeed = speeds.reduce((a, b) => a + b, 0) / speeds.length;

    // Durée du trajet
    const duration = endPoint.timestamp.getTime() - startPoint.timestamp.getTime();
    const durationMinutes = Math.round(duration / (1000 * 60));

    return {
      startTime: startPoint.time,
      endTime: endPoint.time,
      duration: durationMinutes,
      distance: Math.round(totalDistance * 100) / 100, // km avec 2 décimales
      maxSpeed: Math.round(maxSpeed),
      avgSpeed: Math.round(avgSpeed),
      startPosition: startPoint.position,
      endPosition: endPoint.position,
      totalPoints: validPoints.length
    };
  }
}

// Simulateur de données en temps réel pour les tests
export class GPSSimulator {
  constructor() {
    this.isRunning = false;
    this.listeners = [];
    this.currentPosition = {
      latitude: 14.7167, // Dakar
      longitude: -17.4441
    };
  }

  start() {
    this.isRunning = true;
    this.simulate();
  }

  stop() {
    this.isRunning = false;
  }

  addListener(callback) {
    this.listeners.push(callback);
  }

  removeListener(callback) {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  simulate() {
    if (!this.isRunning) return;

    // Simuler un petit mouvement
    const deltaLat = (Math.random() - 0.5) * 0.001; // ~100m
    const deltaLng = (Math.random() - 0.5) * 0.001;
    
    this.currentPosition.latitude += deltaLat;
    this.currentPosition.longitude += deltaLng;

    const speed = Math.random() * 60; // 0-60 km/h
    const heading = Math.random() * 360;

    const simulatedData = {
      vehicleId: '4121',
      timestamp: new Date(),
      time: new Date().toLocaleTimeString(),
      status: 'active',
      position: { ...this.currentPosition },
      speed: Math.round(speed),
      heading: Math.round(heading),
      signal: 95,
      battery: 87,
      isValid: true
    };

    // Notifier tous les listeners
    this.listeners.forEach(callback => callback(simulatedData));

    // Continuer la simulation
    setTimeout(() => this.simulate(), 2000); // Toutes les 2 secondes
  }
} 