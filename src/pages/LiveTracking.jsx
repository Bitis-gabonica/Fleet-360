import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Activity, 
  Gauge, 
  Navigation, 
  Signal, 
  Battery, 
  Clock, 
  Play, 
  Pause, 
  AlertTriangle,
  CheckCircle,
  Route,
  Timer,
  TrendingUp,
  Car
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { GPSParser } from '../utils/gpsParser';

// Import de Mapbox
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Styles CSS additionnels pour la carte
const mapStyles = `
  .mapboxgl-popup-content {
    padding: 0 !important;
    border-radius: 8px !important;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
  }
  .mapboxgl-popup-tip {
    border-top-color: white !important;
  }
  .mapboxgl-ctrl-group {
    border-radius: 8px !important;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1) !important;
  }
  .mapboxgl-map {
    border-radius: 12px !important;
  }
  .vehicle-details-popup {
    animation: slideDown 0.3s ease-out;
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// Injecter les styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = mapStyles;
  document.head.appendChild(styleSheet);
}

// Clé d'API Mapbox (utilisation d'une clé publique fonctionnelle)
mapboxgl.accessToken = 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M3VycTA2emYycXBndHRqcmZ3N3gifQ.HdmIfrO-GUw7OfrPZsMKaQ';

// Boundary d'erreur pour intercepter les crashes React
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('🚨 Erreur interceptée par ErrorBoundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="h-8 w-8 text-red-500" />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Erreur de l'application
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Une erreur est survenue dans le composant LiveTracking. 
              Cela peut être lié à la carte Mapbox ou aux données GPS.
            </p>
            <button 
              onClick={() => {
                this.setState({ hasError: false, error: null, errorInfo: null });
                window.location.reload();
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Recharger la page
            </button>
            {this.state.error && (
              <details className="mt-4">
                <summary className="cursor-pointer text-sm text-gray-500 dark:text-gray-400">
                  Détails techniques
                </summary>
                <pre className="mt-2 text-xs bg-gray-100 dark:bg-gray-700 p-2 rounded overflow-auto">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const LiveTrackingContent = () => {
  const { isDarkMode } = useTheme();
  const [currentData, setCurrentData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [events, setEvents] = useState([]);
  const [tripStats, setTripStats] = useState(null);

  const [wsConnected, setWsConnected] = useState(false);
  const [wsError, setWsError] = useState(null);
  const [lastMessageTime, setLastMessageTime] = useState(null);
  const [wsMessages, setWsMessages] = useState([]);
  const [showDebugPanel, setShowDebugPanel] = useState(false);
  
  const mapRef = useRef(null);
  const mapContainerRef = useRef(null);
  const wsRef = useRef(null);
  const markersRef = useRef({});

  // Informations du véhicule
  const vehicleInfo = {
    id: '9176434121',
    make: 'Mazda',
    model: 'CX-3',
    year: 2016,
    color: 'Rouge',
    plate: 'AA-565-EX',
    image: '/cx3.png'
  };

  // Initialiser la connexion GPS temps réel
  useEffect(() => {
    
    // Fonction pour traiter les nouvelles données GPS
    const handleNewData = (data) => {
      setCurrentData(data);
      setHistoricalData(prev => {
        const newData = [...prev, data].slice(-100); // Garder les 100 derniers points
        
        // Détecter les événements
        if (newData.length > 1) {
          const newEvents = GPSParser.detectEvents(newData.slice(-2));
          if (newEvents.length > 0) {
            setEvents(prev => [...prev, ...newEvents].slice(-20)); // 20 derniers événements
          }
        }
        
        // Calculer les stats de trajet
        if (newData.length > 2) {
          const stats = GPSParser.generateTripStats(newData);
          setTripStats(stats);
        }
        
        return newData;
      });
    };

    // Connexion au serveur GPS via Server-Sent Events (SSE)
    const connectGPSServer = () => {
      try {
        console.log('🌐 Tentative de connexion au serveur GPS via SSE...');
        setWsMessages(prev => [...prev, {
          type: 'connection',
          message: 'Tentative de connexion SSE au serveur GPS',
          timestamp: new Date(),
          status: 'info'
        }].slice(-50));

        // Fonction pour essayer la connexion SSE
        const connectSSE = () => {
          try {
            // Priorité 1 : SSE Stream en temps réel
            const eventSource = new EventSource('http://164.68.98.49:8080/gps-stream');
            
            eventSource.onopen = () => {
              console.log('🌐 SSE connecté au serveur GPS');
              setWsConnected(true);
              setWsError(null);
              setLastMessageTime(new Date());
              
              setWsMessages(prev => [...prev, {
                type: 'connection',
                message: 'SSE connecté avec succès au stream GPS',
                timestamp: new Date(),
                status: 'success'
              }].slice(-50));
            };

            eventSource.onmessage = (event) => {
              try {
                const now = new Date();
                setLastMessageTime(now);
                
                console.log('📡 Données SSE reçues:', event.data);
                
                setWsMessages(prev => [...prev, {
                  type: 'message',
                  message: `SSE: ${event.data.substring(0, 100)}${event.data.length > 100 ? '...' : ''}`,
                  timestamp: now,
                  status: 'info',
                  rawData: event.data
                }].slice(-50));

                // Parser les données GPS
                try {
                  const gpsData = JSON.parse(event.data);
                  handleServerResponse(gpsData);
                } catch (parseError) {
                  console.warn('⚠️ Données SSE non-JSON, traitement comme données brutes');
                  handleRawGPSData(event.data);
                }
                
              } catch (error) {
                console.error('❌ Erreur traitement message SSE:', error);
                setWsMessages(prev => [...prev, {
                  type: 'error',
                  message: `Erreur SSE: ${error.message}`,
                  timestamp: new Date(),
                  status: 'error'
                }].slice(-50));
              }
            };

            eventSource.onerror = (error) => {
              console.error('❌ Erreur SSE:', error);
              setWsConnected(false);
              setWsError('Erreur de connexion SSE');
              
              setWsMessages(prev => [...prev, {
                type: 'error',
                message: 'Erreur SSE, tentative de fallback vers API polling',
                timestamp: new Date(),
                status: 'warning'
              }].slice(-50));

              eventSource.close();
              
              // Fallback vers API polling
              setTimeout(() => {
                console.log('🔄 Fallback vers API polling...');
                startAPIPolling();
              }, 2000);
            };

            // Stocker la référence pour pouvoir fermer la connexion
            wsRef.current = {
              eventSource,
              close: () => {
                if (eventSource.readyState !== EventSource.CLOSED) {
                  eventSource.close();
                }
              }
            };

          } catch (error) {
            console.error('❌ Impossible de créer la connexion SSE:', error);
            setWsError('SSE non supporté, fallback vers API');
            startAPIPolling();
          }
        };

        // Fonction de fallback API polling
        const startAPIPolling = () => {
          console.log('📡 Démarrage API polling...');
          
          const pollAPI = async () => {
            try {
              const response = await fetch('http://164.68.98.49:8080/api/gps', {
                method: 'GET',
                headers: {
                  'Accept': 'application/json',
                  'Content-Type': 'application/json'
                },
                mode: 'cors'
              });

              if (response.ok) {
                const data = await response.json();
                console.log('✅ Données API reçues:', data);
                
                setWsConnected(true);
                setWsError(null);
                setLastMessageTime(new Date());
                
                handleServerResponse(data);
                
              } else {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
              }
              
            } catch (error) {
              console.error('❌ Erreur API polling:', error);
              setWsConnected(false);
              setWsError(`API polling échoué: ${error.message}`);
            }
          };

          // Polling toutes les 3 secondes
          const intervalId = setInterval(pollAPI, 3000);
          
          // Première tentative immédiate
          pollAPI();
          
          wsRef.current = {
            intervalId,
            close: () => clearInterval(intervalId)
          };
        };

        // Démarrer par SSE
        connectSSE();

      } catch (error) {
        console.error('❌ Erreur générale connexion GPS:', error);
        setWsError('Impossible de se connecter au serveur GPS');
        setWsMessages(prev => [...prev, {
          type: 'error',
          message: `Erreur de connexion: ${error.message}`,
          timestamp: new Date(),
          status: 'error'
        }].slice(-50));
      }
    };

    // Fonction pour traiter les réponses du serveur
    const handleServerResponse = (data) => {
      setLastMessageTime(new Date());
      
      setWsMessages(prev => [...prev, {
        type: 'message',
        message: `Données reçues: ${JSON.stringify(data).substring(0, 100)}...`,
        timestamp: new Date(),
        status: 'info',
        rawData: JSON.stringify(data)
      }].slice(-50));

      // Traiter les données comme des données GPS
      if (data.type === 'gps' && data.data) {
        const gpsData = data.data;
        
        // Vérifier si c'est notre véhicule
        if (gpsData.trackerId && gpsData.trackerId !== vehicleInfo.id) {
          console.warn(`⚠️ GPS pour un autre véhicule (${gpsData.trackerId} ≠ ${vehicleInfo.id})`);
          return;
        }
        
        // Convertir au format attendu
        const formattedData = {
          vehicleId: gpsData.trackerId || vehicleInfo.id,
          timestamp: gpsData.timestamp ? new Date(gpsData.timestamp * 1000) : new Date(),
          time: formatTime(gpsData.time),
          status: gpsData.status === 'A' ? 'active' : 'invalid',
          position: {
            latitude: parseFloat(gpsData.latitude) || 0,
            longitude: parseFloat(gpsData.longitude) || 0
          },
          speed: parseFloat(gpsData.speed) || 0,
          heading: parseInt(gpsData.direction) || 0,
          signal: gpsData.signal || 95,
          battery: gpsData.battery || 87,
          date: gpsData.date || new Date().toLocaleDateString(),
          isValid: gpsData.status === 'A'
        };

        if (formattedData.position.latitude !== 0 && formattedData.position.longitude !== 0) {
          handleNewData(formattedData);
        }
      }
    };

    // Fonction pour traiter les données GPS brutes
    const handleRawGPSData = (rawData) => {
      console.log('📡 Traitement données GPS brutes:', rawData);
      setWsMessages(prev => [...prev, {
        type: 'raw',
        message: `Données brutes: ${rawData.substring(0, 50)}...`,
        timestamp: new Date(),
        status: 'info',
        rawData: rawData
      }].slice(-50));

      // Essayer de parser comme données télématiques
      try {
        const result = testRealGPSData();
        if (result.success) {
          setCurrentData(result.data[result.data.length - 1]);
          setHistoricalData(result.data);
          setEvents(result.events);
          setTripStats(result.stats);
        }
      } catch (error) {
        console.error('Erreur parsing données brutes:', error);
      }
    };

    // Fonction pour formater l'heure HHMMSS
    const formatTime = (timeStr) => {
      if (!timeStr || timeStr.length !== 6) return new Date().toLocaleTimeString();
      
      const hours = timeStr.substring(0, 2);
      const minutes = timeStr.substring(2, 4);
      const seconds = timeStr.substring(4, 6);
      
      return `${hours}:${minutes}:${seconds}`;
    };

    // Démarrer la connexion GPS
    connectGPSServer();

    return () => {
      // Nettoyer les connexions
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  // Initialiser la carte Mapbox
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Déterminer la position initiale
    let initialCenter = [-17.4441, 14.7167]; // Dakar par défaut
    let initialZoom = 12;

    // Si on a des données de position, utiliser la dernière position
    if (currentData && currentData.position) {
      initialCenter = [currentData.position.longitude, currentData.position.latitude];
      initialZoom = 15;
    } else if (historicalData.length > 0) {
      // Sinon utiliser la dernière position de l'historique
      const lastPosition = historicalData[historicalData.length - 1];
      initialCenter = [lastPosition.position.longitude, lastPosition.position.latitude];
      initialZoom = 15;
    }

    try {
      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: isDarkMode ? 'mapbox://styles/mapbox/dark-v10' : 'mapbox://styles/mapbox/streets-v11',
        center: initialCenter,
        zoom: initialZoom,
        attributionControl: true,
        logoPosition: 'bottom-right',
        interactive: true,
        trackResize: true
      });

      // Attendre que la carte soit chargée avant d'ajouter des contrôles
      map.on('load', () => {
        console.log('🗺️ Carte Mapbox chargée avec succès');
        
        // Vérifier que le style est bien chargé
        if (map.isStyleLoaded()) {
          console.log('✅ Style de carte chargé');
        }
        
        // Ajouter les contrôles seulement après le chargement
        map.addControl(new mapboxgl.NavigationControl(), 'top-right');
        map.addControl(new mapboxgl.FullscreenControl(), 'top-right');
        map.addControl(new mapboxgl.ScaleControl(), 'bottom-left');

        // Si on a déjà des données, ajouter le marqueur
        if (currentData && currentData.position) {
          try {
            addVehicleMarker(map, currentData);
          } catch (error) {
            console.warn('⚠️ Erreur ajout marqueur initial:', error);
          }
        }
      });

      // Gestion des erreurs de carte
      map.on('error', (error) => {
        console.error('❌ Erreur carte Mapbox:', error);
        
        // Si erreur de style, essayer de recharger avec un style de base
        if (error.error && error.error.message.includes('style')) {
          console.log('🔄 Tentative de rechargement avec style de base...');
          setTimeout(() => {
            try {
              map.setStyle('mapbox://styles/mapbox/basic-v9');
            } catch (fallbackError) {
              console.error('❌ Échec du fallback style:', fallbackError);
            }
          }, 2000);
        }
      });

      // Surveiller le chargement du style
      map.on('styledata', () => {
        if (map.isStyleLoaded()) {
          console.log('🎨 Style de carte entièrement chargé');
        }
      });

      mapRef.current = map;

    } catch (error) {
      console.error('❌ Erreur initialisation carte:', error);
    }

    return () => {
      try {
        if (mapRef.current) {
          mapRef.current.remove();
          mapRef.current = null;
        }
      } catch (error) {
        console.warn('⚠️ Erreur nettoyage carte:', error);
      }
    };
  }, [isDarkMode]);

  // Effet pour mettre à jour les marqueurs quand les données changent
  useEffect(() => {
    if (!mapRef.current || !currentData || !currentData.position) return;

    // Attendre que la carte soit chargée
    if (!mapRef.current.loaded()) {
      mapRef.current.on('load', () => {
        try {
          addVehicleMarker(mapRef.current, currentData);
        } catch (error) {
          console.warn('⚠️ Erreur ajout marqueur (load):', error);
        }
      });
    } else {
      try {
        addVehicleMarker(mapRef.current, currentData);
      } catch (error) {
        console.warn('⚠️ Erreur ajout marqueur (direct):', error);
      }
    }
  }, [currentData]);

  // Fonction pour ajouter/mettre à jour le marqueur du véhicule
  const addVehicleMarker = (map, data) => {
    console.log('🚗 addVehicleMarker appelé avec:', {
      hasMap: !!map,
      hasData: !!data,
      hasPosition: !!data?.position,
      mapLoaded: map ? map.loaded() : false,
      data: data
    });
    
    try {
      if (!map || !data?.position || !map.loaded()) {
        console.warn('⚠️ Carte non prête ou données invalides pour marqueur', {
          hasMap: !!map,
          hasData: !!data,
          hasPosition: !!data?.position,
          mapLoaded: map ? map.loaded() : false
        });
        return;
      }

      const { latitude, longitude } = data.position;
      console.log('📍 Ajout/mise à jour marqueur véhicule à', latitude, longitude);

      // Supprimer l'ancien marqueur
      if (markersRef.current.vehicle) {
        markersRef.current.vehicle.remove();
        markersRef.current.vehicle = null;
      }
    } catch (error) {
      console.error('❌ Erreur dans addVehicleMarker:', error);
      return;
    }

    // Créer un marqueur personnalisé avec l'image du CX-3
    const el = document.createElement('div');
    el.className = 'vehicle-marker-custom';
    
    // Container principal du marqueur
    const markerContainer = document.createElement('div');
    markerContainer.style.cssText = `
      position: relative;
      width: 40px;
      height: 24px;
      cursor: pointer;
      transform: rotate(${(data.heading || 0) + 90}deg);
      transition: all 0.3s ease;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
    `;

    // Image du véhicule
    const vehicleImg = document.createElement('img');
    vehicleImg.src = vehicleInfo.image;
    vehicleImg.style.cssText = `
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 4px;
      border: 2px solid #dc2626;
      background: white;
    `;

    // Badge de statut (point coloré)
    const statusBadge = document.createElement('div');
    statusBadge.style.cssText = `
      position: absolute;
      top: -4px;
      right: -4px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid white;
      background-color: ${data.status === 'active' ? '#10b981' : '#ef4444'};
      ${data.status === 'active' ? 'animation: pulse 2s infinite;' : ''}
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    `;

    // Pin pointer (pour indiquer la position exacte)
    const pinPointer = document.createElement('div');
    pinPointer.style.cssText = `
      position: absolute;
      bottom: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-top: 8px solid #dc2626;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));
    `;

    // Fallback si l'image ne charge pas
    vehicleImg.onerror = () => {
      vehicleImg.style.display = 'none';
      const fallback = document.createElement('div');
      fallback.style.cssText = `
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #dc2626, #ef4444);
        border-radius: 4px;
        border: 2px solid #dc2626;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
      `;
      fallback.innerHTML = '🚗';
      markerContainer.insertBefore(fallback, statusBadge);
    };

    // Assemblage du marqueur
    markerContainer.appendChild(vehicleImg);
    markerContainer.appendChild(statusBadge);
    markerContainer.appendChild(pinPointer);
    el.appendChild(markerContainer);

    try {
      // Ajouter le nouveau marqueur
      const marker = new mapboxgl.Marker({
        element: el,
        anchor: 'bottom'
      })
        .setLngLat([longitude, latitude])
        .setPopup(
          new mapboxgl.Popup({ 
            offset: [0, -45],
            closeButton: true,
            closeOnClick: false,
            maxWidth: '320px'
          })
            .setHTML(`
              <div style="padding: 16px; font-family: Arial, sans-serif; min-width: 280px;">
                <!-- En-tête avec image cliquable -->
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #e5e7eb;">
                  <img 
                    src="${vehicleInfo.image}" 
                    alt="${vehicleInfo.make} ${vehicleInfo.model}"
                    style="width: 48px; height: 32px; object-fit: cover; border-radius: 6px; border: 2px solid #dc2626; cursor: pointer;"
                    onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'"
                    onerror="this.style.display='none'"
                  />
                                     <!-- Détails du véhicule (cachés par défaut) -->
                   <div class="vehicle-details-popup" style="display: none; position: absolute; top: 100%; left: 0; right: 0; background: white; border: 1px solid #d1d5db; border-radius: 8px; padding: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); z-index: 1000;">
                     <h5 style="margin: 0 0 8px 0; font-weight: bold; color: #1f2937; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px;">📋 Informations Véhicule</h5>
                     <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px; color: #374151;">
                       <div>
                         <strong style="color: #dc2626;">🏷️ Tracker ID:</strong><br/>
                         <span style="font-family: monospace; background: #f3f4f6; padding: 2px 4px; border-radius: 3px;">${vehicleInfo.id}</span>
                       </div>
                       <div>
                         <strong style="color: #dc2626;">🚗 Modèle:</strong><br/>
                         ${vehicleInfo.make} ${vehicleInfo.model}
                       </div>
                       <div>
                         <strong style="color: #dc2626;">📅 Année:</strong><br/>
                         ${vehicleInfo.year}
                       </div>
                       <div>
                         <strong style="color: #dc2626;">🎨 Couleur:</strong><br/>
                         ${vehicleInfo.color}
                       </div>
                       <div style="grid-column: span 2; margin-top: 4px; padding-top: 4px; border-top: 1px solid #e5e7eb;">
                         <strong style="color: #dc2626;">🆔 Plaque d'immatriculation:</strong><br/>
                         <span style="font-weight: bold; font-size: 14px; color: #1f2937;">${vehicleInfo.plate}</span>
                       </div>
                     </div>
                   </div>
                  <div>
                    <h4 style="margin: 0; font-weight: bold; color: #1f2937;">${vehicleInfo.make} ${vehicleInfo.model}</h4>
                    <p style="margin: 2px 0 0 0; font-size: 13px; color: #6b7280;">${vehicleInfo.plate}</p>
                    <p style="margin: 2px 0 0 0; font-size: 11px; color: #9ca3af;">Cliquez sur l'image pour plus d'infos</p>
                  </div>
                </div>
                
                <!-- Données temps réel -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 13px;">
                  <div>
                    <div style="color: #374151; margin-bottom: 6px;">
                      <span style="font-weight: 600;">🚗 Vitesse:</span><br/>
                      <span style="font-size: 16px; font-weight: bold; color: #dc2626;">${data.speed || 0} km/h</span>
                    </div>
                    <div style="color: #374151;">
                      <span style="font-weight: 600;">🧭 Direction:</span><br/>
                      <span style="font-weight: bold;">${data.heading || 0}°</span>
                    </div>
                  </div>
                  <div>
                    <div style="color: #374151; margin-bottom: 6px;">
                      <span style="font-weight: 600;">⏰ Heure:</span><br/>
                      <span style="font-weight: bold;">${data.time || new Date().toLocaleTimeString()}</span>
                    </div>
                    <div style="color: #374151;">
                      <span style="font-weight: 600;">📡 Statut:</span><br/>
                      <span style="font-weight: bold; color: ${data.status === 'active' ? '#059669' : '#dc2626'};">
                        ${data.status === 'active' ? '🟢 En ligne' : '🔴 Hors ligne'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <!-- Position GPS -->
                <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #6b7280;">
                  📍 Position: ${latitude.toFixed(6)}°, ${longitude.toFixed(6)}°
                </div>
              </div>
            `)
        )
        .addTo(map);

      markersRef.current.vehicle = marker;
      console.log('✅ Marqueur véhicule ajouté avec succès');

    } catch (markerError) {
      console.error('❌ Erreur création marqueur:', markerError);
    }
  };

  // Mettre à jour la carte avec les nouvelles positions
  useEffect(() => {
    console.log('🔄 Effet mise à jour carte - currentData:', currentData);
    console.log('🔄 Effet mise à jour carte - mapRef.current:', !!mapRef.current);
    
    if (!mapRef.current || !currentData?.position) {
      console.warn('⚠️ Pas de carte ou pas de données position:', {
        hasMap: !!mapRef.current,
        hasCurrentData: !!currentData,
        hasPosition: !!currentData?.position
      });
      return;
    }

    const map = mapRef.current;
    console.log('📍 Données disponibles pour marqueur:', currentData);
    
    // Vérifier que la carte est prête
    if (!map.loaded()) {
      console.log('🗺️ Carte pas encore chargée, attente...');
      map.on('load', () => {
        try {
          if (currentData?.position) {
            const { latitude, longitude } = currentData.position;
            addVehicleMarker(map, currentData);
            map.flyTo({
              center: [longitude, latitude],
              zoom: Math.max(map.getZoom(), 15),
              duration: 1000,
              essential: true
            });
          }
        } catch (error) {
          console.error('❌ Erreur mise à jour carte (load):', error);
        }
      });
      return;
    }

    try {
      const { latitude, longitude } = currentData.position;

      // Ajouter/mettre à jour le marqueur du véhicule
      addVehicleMarker(map, currentData);

      // Centrer la carte sur la dernière position du véhicule
      map.flyTo({
        center: [longitude, latitude],
        zoom: Math.max(map.getZoom(), 15), // Garder le zoom actuel s'il est plus élevé
        duration: 1000,
        essential: true // Animation prioritaire
      });
    } catch (error) {
      console.error('❌ Erreur mise à jour carte:', error);
    }

    // Ajouter/mettre à jour la trace du parcours
    try {
      if (historicalData.length > 1) {
        const coordinates = historicalData.map(point => [
          point.position.longitude,
          point.position.latitude
        ]);

        // Supprimer l'ancienne trace si elle existe
        if (map.getSource('route')) {
          map.removeLayer('route');
          map.removeSource('route');
        }

        // Ajouter la nouvelle trace
        map.addSource('route', {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {
              vehicleId: vehicleInfo.id
            },
            geometry: {
              type: 'LineString',
              coordinates: coordinates
            }
          }
        });

        map.addLayer({
          id: 'route',
          type: 'line',
          source: 'route',
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': '#3b82f6',
            'line-width': 4,
            'line-opacity': 0.8,
            'line-dasharray': [1, 0] // Ligne continue
          }
        });

        // Ajouter des points pour marquer les positions importantes
        if (coordinates.length > 2) {
          // Point de départ (vert)
          const startMarker = document.createElement('div');
          startMarker.className = 'route-marker start';
          startMarker.style.cssText = `
            width: 12px;
            height: 12px;
            background-color: #10b981;
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          `;

          new mapboxgl.Marker(startMarker)
            .setLngLat(coordinates[0])
            .setPopup(new mapboxgl.Popup({ offset: 15 }).setHTML('<div class="text-xs font-medium text-green-700">Départ</div>'))
            .addTo(map);
        }
        
        console.log('🛣️ Trace du parcours mise à jour');
      }
    } catch (traceError) {
      console.warn('⚠️ Erreur mise à jour trace parcours:', traceError);
    }
  }, [currentData, historicalData]);



  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Header avec contrôles */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Suivi GPS Temps Réel
            </h1>
            <div className="flex items-center space-x-4 mt-2">
              <p className="text-gray-600 dark:text-gray-400">
                {vehicleInfo.make} {vehicleInfo.model} {vehicleInfo.year} - {vehicleInfo.color}
              </p>
              <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                wsConnected 
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                  : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
              }`}>
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  wsConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                }`}></div>
                {wsConnected ? 'GPS Temps Réel' : 'Connexion GPS...'}
              </div>
              {wsError && (
                <div className="text-xs text-red-600 dark:text-red-400">
                  {wsError}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowDebugPanel(!showDebugPanel)}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                showDebugPanel 
                  ? 'bg-orange-600 hover:bg-orange-700 text-white'
                  : 'bg-orange-100 hover:bg-orange-200 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
              }`}
            >
              <Activity className="h-4 w-4 mr-2" />
              Debug GPS
            </button>
          </div>
        </div>

                {/* Statut actuel du véhicule */}
        {currentData && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Position Actuelle
                </h3>
                <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  currentData.status === 'active'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                }`}>
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    currentData.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                  }`}></div>
                  {currentData.status === 'active' ? 'En ligne' : 'Hors ligne'}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {/* Position */}
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">GPS</span>
                  </div>
                  <div className="text-sm text-gray-900 dark:text-white font-medium">
                    {currentData.position.latitude.toFixed(4)}°
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {currentData.position.longitude.toFixed(4)}°
                  </div>
                </div>

                {/* Vitesse */}
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Gauge className="h-5 w-5 text-green-600 dark:text-green-400" />
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium">VITESSE</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {currentData.speed}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">km/h</div>
                </div>

                {/* Direction */}
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Navigation className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">CAP</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {currentData.heading}°
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {getCompassDirection(currentData.heading)}
                  </div>
                </div>

                {/* Signal */}
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Signal className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                    <span className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">SIGNAL</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {currentData.signal}%
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {getSignalQuality(currentData.signal)}
                  </div>
                </div>

                {/* Batterie */}
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Battery className="h-5 w-5 text-red-600 dark:text-red-400" />
                    <span className="text-xs text-red-600 dark:text-red-400 font-medium">BATTERIE</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {currentData.battery}%
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {getBatteryStatus(currentData.battery)}
                  </div>
                </div>

                {/* Heure */}
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">HEURE</span>
                  </div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {currentData.time}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date().toLocaleDateString('fr-FR')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Informations du Véhicule */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                  <Car className="h-5 w-5 mr-2 text-blue-600" />
                  Véhicule - {vehicleInfo.make} {vehicleInfo.model}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {vehicleInfo.year} • {vehicleInfo.color} • {vehicleInfo.plate}
                </p>
              </div>
              
              {/* Image du véhicule */}
              <div className="flex-shrink-0">
                <div className="relative group">
                  <img 
                    src={vehicleInfo.image} 
                    alt={`${vehicleInfo.make} ${vehicleInfo.model}`}
                    className="w-40 h-24 object-cover rounded-xl border-2 border-gray-200 dark:border-gray-600 shadow-md group-hover:shadow-lg transition-all duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback si l'image ne charge pas */}
                  <div className="hidden w-40 h-24 bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/30 dark:to-red-800/30 rounded-xl border-2 border-gray-200 dark:border-gray-600 items-center justify-center">
                    <div className="text-center">
                      <Car className="h-8 w-8 text-red-600 dark:text-red-400 mx-auto mb-1" />
                      <div className="text-xs text-red-700 dark:text-red-300 font-medium">
                        {vehicleInfo.make}
                      </div>
                    </div>
                  </div>
                  {/* Badge de statut */}
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center ${
                    wsConnected 
                      ? 'bg-green-500 animate-pulse' 
                      : currentData ? 'bg-blue-500' : 'bg-gray-400'
                  }`}>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">TRACKER ID</div>
                <div className="font-bold text-gray-900 dark:text-white">{vehicleInfo.id}</div>
              </div>
              
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-xs text-green-600 dark:text-green-400 font-medium mb-1">MODÈLE</div>
                <div className="font-bold text-gray-900 dark:text-white">{vehicleInfo.make}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{vehicleInfo.model}</div>
              </div>
              
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-1">ANNÉE</div>
                <div className="font-bold text-gray-900 dark:text-white">{vehicleInfo.year}</div>
              </div>
              
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="text-xs text-yellow-600 dark:text-yellow-400 font-medium mb-1">COULEUR</div>
                <div className="font-bold text-gray-900 dark:text-white">{vehicleInfo.color}</div>
              </div>
              
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="text-xs text-red-600 dark:text-red-400 font-medium mb-1">PLAQUE</div>
                <div className="font-bold text-gray-900 dark:text-white">{vehicleInfo.plate}</div>
              </div>
              
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-xs text-gray-600 dark:text-gray-400 font-medium mb-1">CONNEXION</div>
                <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                  wsConnected 
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                    : currentData 
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
                    : 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400'
                }`}>
                  {wsConnected ? 'Temps Réel' : currentData ? 'Dernière Position' : 'En attente GPS'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Panneau de Debug GPS */}
        {showDebugPanel && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-orange-600" />
                  Debug GPS - Diagnostic Temps Réel
                </h3>
                <button
                  onClick={() => setWsMessages([])}
                  className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded"
                >
                  Vider les logs
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* État de connexion */}
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    État WebSocket
                  </div>
                  <div className={`text-lg font-bold ${
                    wsConnected ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {wsConnected ? '🟢 Connecté' : '🔴 Déconnecté'}
                  </div>
                  {wsError && (
                    <div className="text-xs text-red-600 dark:text-red-400 mt-1">
                      {wsError}
                    </div>
                  )}
                </div>

                {/* Dernier message */}
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Dernier Message
                  </div>
                  <div className="text-sm text-gray-900 dark:text-white">
                    {lastMessageTime ? lastMessageTime.toLocaleTimeString() : 'Aucun'}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {lastMessageTime && `Il y a ${Math.round((new Date() - lastMessageTime) / 1000)}s`}
                  </div>
                </div>

                {/* Tracker attendu */}
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tracker Attendu
                  </div>
                  <div className="text-sm font-mono text-gray-900 dark:text-white">
                    {vehicleInfo.id}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {vehicleInfo.plate}
                  </div>
                </div>
              </div>

              {/* Logs en temps réel */}
              <div className="border border-gray-200 dark:border-gray-600 rounded-lg">
                <div className="p-3 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    Messages WebSocket ({wsMessages.length}/50)
                  </h4>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {wsMessages.length > 0 ? (
                    <div className="p-3 space-y-2">
                      {wsMessages.slice().reverse().map((msg, index) => (
                        <div key={index} className={`p-2 rounded text-xs ${
                          msg.status === 'success' ? 'bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-400' :
                          msg.status === 'error' ? 'bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-400' :
                          msg.status === 'warning' ? 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400' :
                          'bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
                        }`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{msg.type.toUpperCase()}</span>
                            <span className="text-xs opacity-75">
                              {msg.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                          <div>{msg.message}</div>
                          {msg.rawData && (
                            <details className="mt-1">
                              <summary className="cursor-pointer opacity-75">Données brutes</summary>
                              <pre className="mt-1 text-xs opacity-75 whitespace-pre-wrap break-all">
                                {msg.rawData}
                              </pre>
                            </details>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                      Aucun message reçu
                    </div>
                  )}
                </div>
              </div>

              {/* Test de connectivité */}
              <div className="mt-4 flex items-center space-x-3">
                <button
                  onClick={async () => {
                    setWsMessages(prev => [...prev, {
                      type: 'test',
                      message: 'Test des endpoints en cours...',
                      timestamp: new Date(),
                      status: 'info'
                    }].slice(-50));

                    // Test des différents endpoints
                    const endpoints = [
                      { url: 'http://164.68.98.49:8080/api/gps', name: 'API GPS' },
                      { url: 'http://164.68.98.49:8080/gps-stream', name: 'SSE Stream' }
                    ];

                    for (const endpoint of endpoints) {
                      try {
                        const response = await fetch(endpoint.url, {
                          method: 'GET',
                          mode: 'cors'
                        });
                        
                        setWsMessages(prev => [...prev, {
                          type: 'test',
                          message: `✅ ${endpoint.name}: ${response.status} ${response.statusText}`,
                          timestamp: new Date(),
                          status: 'success'
                        }].slice(-50));

                        if (endpoint.name === 'API GPS' && response.ok) {
                          const data = await response.text();
                          setWsMessages(prev => [...prev, {
                            type: 'test',
                            message: `📡 Données API: ${data.substring(0, 100)}...`,
                            timestamp: new Date(),
                            status: 'info'
                          }].slice(-50));
                        }
                        
                      } catch (error) {
                        setWsMessages(prev => [...prev, {
                          type: 'test',
                          message: `❌ ${endpoint.name}: ${error.message}`,
                          timestamp: new Date(),
                          status: 'error'
                        }].slice(-50));
                      }
                    }
                  }}
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded"
                >
                  Test Endpoints
                </button>
                
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Serveur: http://164.68.98.49:8080 (SSE Stream + API fallback)
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Carte Mapbox */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Carte de Suivi - Temps Réel
                  </h3>
                  <div className="flex items-center space-x-4">
                    {currentData && (
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {currentData.position.latitude.toFixed(6)}°, {currentData.position.longitude.toFixed(6)}°
                      </div>
                    )}
                    {currentData && mapRef.current && (
                      <button
                        onClick={() => {
                          const { latitude, longitude } = currentData.position;
                          mapRef.current.flyTo({
                            center: [longitude, latitude],
                            zoom: 16,
                            duration: 1500
                          });
                        }}
                        className="flex items-center px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg transition-colors"
                      >
                        <MapPin className="h-3 w-3 mr-1" />
                        Centrer sur véhicule
                      </button>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="relative">
                {/* Container Mapbox */}
                <div 
                  ref={mapContainerRef}
                  className="h-96 w-full rounded-b-xl"
                  style={{ minHeight: '400px' }}
                />
                
                {/* Overlay avec les infos de trace */}
                {historicalData.length > 0 && (
                  <div className="absolute top-4 left-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg border border-gray-200 dark:border-gray-600 z-10">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        Trace Active
                      </span>
                    </div>
                    <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                      <div>Points: {historicalData.length}</div>
                      <div>Distance: {tripStats?.distance || 0} km</div>
                      <div>Vitesse: {currentData?.speed || 0} km/h</div>
                    </div>
                  </div>
                )}

                {/* Légende */}
                <div className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg border border-gray-200 dark:border-gray-600 z-10">
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-red-500 rounded bg-white flex items-center justify-center">
                        🚗
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">Véhicule</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-1 bg-blue-500 rounded"></div>
                      <span className="text-gray-700 dark:text-gray-300">Parcours</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel latéral - Événements et Stats */}
          <div className="space-y-6">
            
            {/* Statistiques de trajet */}
            {tripStats && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Statistiques de Trajet
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Route className="h-4 w-4 text-blue-500 mr-2" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Distance</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {tripStats.distance} km
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Timer className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Durée</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {tripStats.duration} min
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-orange-500 mr-2" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Vitesse max</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {tripStats.maxSpeed} km/h
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Gauge className="h-4 w-4 text-purple-500 mr-2" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Vitesse moy.</span>
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {tripStats.avgSpeed} km/h
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Événements récents */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Événements Récents
                </h3>
              </div>
              <div className="p-6">
                {events.length > 0 ? (
                  <div className="space-y-3">
                    {events.slice(-10).reverse().map((event, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          event.type === 'start' ? 'bg-green-100 dark:bg-green-900/30' :
                          event.type === 'stop' ? 'bg-red-100 dark:bg-red-900/30' :
                          'bg-yellow-100 dark:bg-yellow-900/30'
                        }`}>
                          {event.type === 'start' ? (
                            <Play className="h-4 w-4 text-green-600 dark:text-green-400" />
                          ) : event.type === 'stop' ? (
                            <Pause className="h-4 w-4 text-red-600 dark:text-red-400" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {event.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {event.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 dark:text-gray-400">
                      Aucun événement détecté
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
};

// Fonctions utilitaires
const getCompassDirection = (heading) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(heading / 45) % 8;
  return directions[index];
};

const getSignalQuality = (signal) => {
  if (signal >= 80) return 'Excellent';
  if (signal >= 60) return 'Bon';
  if (signal >= 40) return 'Moyen';
  return 'Faible';
};

const getBatteryStatus = (battery) => {
  if (battery >= 80) return 'Pleine';
  if (battery >= 50) return 'Bonne';
  if (battery >= 20) return 'Faible';
  return 'Critique';
};

// Composant principal avec ErrorBoundary
const LiveTracking = () => {
  return (
    <ErrorBoundary>
      <LiveTrackingContent />
    </ErrorBoundary>
  );
};

export default LiveTracking; 