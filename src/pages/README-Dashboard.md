# Dashboard de Gestion de Flotte

Ce dashboard est inspiré d'une interface de gestion de flotte moderne avec des statistiques en temps réel, une carte interactive et un tableau de suivi des véhicules.

## Fonctionnalités

### 📊 **Statistiques en Temps Réel**
- Véhicules en ligne
- Véhicules hors ligne
- Véhicules expirés
- Véhicules sans données

### 🗺️ **Carte Interactive (Mapbox)**
- Localisation des véhicules en temps réel
- Marqueurs colorés selon le statut
- Popups avec informations détaillées
- Contrôles de navigation

### 📋 **Tableau de Suivi**
- Informations complètes des véhicules
- Statuts colorés
- Indicateurs visuels pour l'énergie
- Informations de localisation

### 🔍 **Objets Prioritaires**
- Recherche rapide
- Liste des véhicules prioritaires
- Indicateurs de statut

### 📈 **Graphique de Statut**
- Répartition des statuts des véhicules
- Visualisation circulaire interactive

## Configuration Mapbox

### 1. Obtenir un Token Mapbox

1. Créez un compte sur [mapbox.com](https://mapbox.com)
2. Accédez à votre tableau de bord
3. Créez un nouveau token d'accès
4. Copiez le token

### 2. Configuration du Token

Créez un fichier `.env` à la racine du projet :

```env
VITE_MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
```

### 3. Styles de Carte Disponibles

Le dashboard utilise par défaut le style `light-v11`. Vous pouvez changer le style dans le composant Dashboard :

```javascript
style: 'mapbox://styles/mapbox/light-v11' // Style actuel
```

Autres styles disponibles :
- `mapbox://styles/mapbox/streets-v11`
- `mapbox://styles/mapbox/outdoors-v11`
- `mapbox://styles/mapbox/satellite-v9`
- `mapbox://styles/mapbox/dark-v10`

## Données Mock

Le dashboard utilise actuellement des données mock définies dans `src/utils/mockData.js`. 

### Structure des Données

```javascript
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
  }
];
```

## Intégration avec API Réelle

Pour connecter le dashboard à une API réelle :

1. Remplacez les imports de `mockData` par des appels API
2. Utilisez React Query pour la gestion des données
3. Implémentez la mise à jour en temps réel avec WebSockets

### Exemple d'intégration API

```javascript
import { useQuery } from '@tanstack/react-query';
import { fetchVehicles } from '../api/vehicles';

const Dashboard = () => {
  const { data: vehicles, isLoading } = useQuery({
    queryKey: ['vehicles'],
    queryFn: fetchVehicles,
    refetchInterval: 30000, // Rafraîchissement toutes les 30 secondes
  });

  // Reste du composant...
};
```

## Personnalisation

### Couleurs de Statut

Les couleurs sont définies dans `mockData.js` :

```javascript
export const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'en ligne':
      return 'bg-green-100 text-green-800';
    case 'hors ligne':
      return 'bg-red-100 text-red-800';
    // ...
  }
};
```

### Marqueurs de Carte

Les couleurs des marqueurs sont définies dans le composant Dashboard :

```javascript
const markerColor = vehicle.statut === 'En ligne' ? '#10B981' : 
                  vehicle.statut === 'En mouvement' ? '#3B82F6' : '#EF4444';
```

## Dépendances

- `mapbox-gl` : Carte interactive
- `recharts` : Graphiques
- `lucide-react` : Icônes
- `@tanstack/react-query` : Gestion des données

## Troubleshooting

### Problème de Token Mapbox

Si la carte ne s'affiche pas :
1. Vérifiez que le token est correct dans le fichier `.env`
2. Assurez-vous que le token a les permissions nécessaires
3. Redémarrez le serveur de développement

### Problème de Styles CSS

Si les styles Mapbox ne s'appliquent pas :
1. Vérifiez que `mapbox.css` est importé dans `main.jsx`
2. Assurez-vous que les styles personnalisés ne sont pas en conflit 