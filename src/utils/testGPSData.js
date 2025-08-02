// Données GPS réelles fournies par l'utilisateur
export const realGPSData = `4121,V1,131952,A,1443.3038,N,01727.9399,W,000.00,000,070725,FFFFFBFF,608,01,7500,94987#
4121,V1,132252,A,1443.3038,N,01727.9399,W,000.00,000,070725,FFFFFBFF,000,00,00000,0000#
4121,V1,132553,A,1443.3038,N,01727.9399,W,000.00,000,070725,FFFFFBFF,000,00,00000,0000#
4121,V1,132853,A,1443.3038,N,01727.9399,W,000.00,000,070725,FFFFFBFF,000,00,00000,0000#
4121,V1,133155,A,1443.3104,N,01727.9333,W,004.10,174,070725,FFFFFBFF,608,01,7500,94987#`;

import { GPSParser } from './gpsParser';

// Fonction pour tester les données réelles
export const testRealGPSData = () => {
  console.log('🔍 Test des données GPS réelles...');
  
  const parsedData = GPSParser.parseGPSData(realGPSData);
  
  console.log('📊 Données parsées:', parsedData);
  
  if (parsedData.length > 0) {
    console.log('✅ Parsing réussi !');
    console.log(`📍 ${parsedData.length} points GPS détectés`);
    
    // Afficher le premier et dernier point
    const firstPoint = parsedData[0];
    const lastPoint = parsedData[parsedData.length - 1];
    
    console.log('🏁 Premier point:', {
      position: firstPoint.position,
      vitesse: firstPoint.speed,
      heure: firstPoint.time
    });
    
    console.log('🏁 Dernier point:', {
      position: lastPoint.position,
      vitesse: lastPoint.speed,
      heure: lastPoint.time
    });
    
    // Détecter les événements
    const events = GPSParser.detectEvents(parsedData);
    console.log('⚡ Événements détectés:', events);
    
    // Calculer les statistiques
    const stats = GPSParser.generateTripStats(parsedData);
    console.log('📈 Statistiques de trajet:', stats);
    
    // Vérifier le mouvement
    if (parsedData.length > 1) {
      const distance = GPSParser.calculateDistance(
        firstPoint.position.latitude,
        firstPoint.position.longitude,
        lastPoint.position.latitude,
        lastPoint.position.longitude
      );
      console.log(`🚗 Distance parcourue: ${(distance * 1000).toFixed(1)} mètres`);
    }
    
    return {
      success: true,
      data: parsedData,
      events: events,
      stats: stats
    };
  } else {
    console.log('❌ Aucune donnée GPS valide trouvée');
    return {
      success: false,
      data: [],
      events: [],
      stats: null
    };
  }
};

// Données d'exemple pour les tests
export const sampleGPSData = `4121,V1,100000,A,1443.3038,N,01727.9399,W,000.00,000,070725,FFFFFBFF,608,01,7500,94987#
4121,V1,100030,A,1443.3045,N,01727.9390,W,005.20,090,070725,FFFFFBFF,608,01,7500,94987#
4121,V1,100100,A,1443.3055,N,01727.9380,W,010.50,090,070725,FFFFFBFF,608,01,7500,94987#
4121,V1,100130,A,1443.3065,N,01727.9370,W,015.30,090,070725,FFFFFBFF,608,01,7500,94987#
4121,V1,100200,A,1443.3075,N,01727.9360,W,000.00,090,070725,FFFFFBFF,608,01,7500,94987#`;

// Fonction pour tester avec des données simulées
export const testSampleGPSData = () => {
  console.log('🧪 Test avec données simulées...');
  return testGPSDataString(sampleGPSData);
};

// Fonction générique pour tester n'importe quelle chaîne GPS
export const testGPSDataString = (gpsString) => {
  const parsedData = GPSParser.parseGPSData(gpsString);
  
  const result = {
    success: parsedData.length > 0,
    pointCount: parsedData.length,
    data: parsedData,
    events: [],
    stats: null
  };
  
  if (result.success) {
    result.events = GPSParser.detectEvents(parsedData);
    result.stats = GPSParser.generateTripStats(parsedData);
  }
  
  return result;
};

// Analyse détaillée des coordonnées
export const analyzeCoordinates = (parsedData) => {
  if (!parsedData || parsedData.length === 0) return null;
  
  const latitudes = parsedData.map(p => p.position.latitude);
  const longitudes = parsedData.map(p => p.position.longitude);
  
  return {
    bounds: {
      north: Math.max(...latitudes),
      south: Math.min(...latitudes),
      east: Math.max(...longitudes),
      west: Math.min(...longitudes)
    },
    center: {
      latitude: latitudes.reduce((a, b) => a + b, 0) / latitudes.length,
      longitude: longitudes.reduce((a, b) => a + b, 0) / longitudes.length
    },
    spread: {
      latSpread: Math.max(...latitudes) - Math.min(...latitudes),
      lngSpread: Math.max(...longitudes) - Math.min(...longitudes)
    }
  };
};

// Détecteur de qualité des données GPS
export const assessGPSQuality = (parsedData) => {
  if (!parsedData || parsedData.length === 0) {
    return { quality: 'poor', issues: ['Aucune donnée'] };
  }
  
  const issues = [];
  const validPoints = parsedData.filter(p => p.isValid);
  
  // Vérifier le ratio de points valides
  const validRatio = validPoints.length / parsedData.length;
  if (validRatio < 0.8) {
    issues.push(`Seulement ${Math.round(validRatio * 100)}% de points valides`);
  }
  
  // Vérifier la continuité temporelle
  const timeGaps = [];
  for (let i = 1; i < parsedData.length; i++) {
    const prevTime = parsedData[i-1].time;
    const currTime = parsedData[i].time;
    // Analyser les gaps de temps si nécessaire
  }
  
  // Vérifier la cohérence des vitesses
  const speeds = validPoints.map(p => p.speed);
  const maxSpeed = Math.max(...speeds);
  if (maxSpeed > 200) {
    issues.push(`Vitesse suspecte détectée: ${maxSpeed} km/h`);
  }
  
  // Évaluer la qualité globale
  let quality = 'excellent';
  if (issues.length > 2) quality = 'poor';
  else if (issues.length > 0) quality = 'good';
  
  return {
    quality,
    issues,
    validPoints: validPoints.length,
    totalPoints: parsedData.length,
    validRatio: Math.round(validRatio * 100)
  };
}; 