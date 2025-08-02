# AUTH-1: Intégration Clerk (Authentification User/Org)

## Résumé des changements

Cette branche intègre Clerk pour l'authentification des utilisateurs et la gestion des organisations dans l'application Fleet360.

## Nouveaux fichiers créés

### Configuration
- `src/config/clerk.js` - Configuration Clerk avec rôles et permissions
- `CLERK_SETUP.md` - Guide de configuration Clerk

### Contextes
- `src/contexts/ClerkAuthContext.jsx` - Contexte d'authentification avec Clerk

### Composants
- `src/components/ClerkProtectedRoute.jsx` - Routes protégées avec Clerk
- `src/components/UserProfile.jsx` - Composant de profil utilisateur

### Pages
- `src/pages/ClerkLogin.jsx` - Page de connexion avec Clerk
- `src/pages/ClerkSignUp.jsx` - Page d'inscription avec sélection du type de client

## Fichiers modifiés

### Configuration
- `src/main.jsx` - Ajout du ClerkProvider
- `src/App.jsx` - Remplacement de l'ancien système d'auth par Clerk
- `src/components/Sidebar.jsx` - Intégration du nouveau système d'auth

## Fonctionnalités implémentées

### 1. Authentification utilisateur
- ✅ Connexion avec email/mot de passe
- ✅ Inscription avec validation
- ✅ Gestion des sessions
- ✅ Déconnexion sécurisée

### 2. Gestion des organisations
- ✅ Support des organisations Clerk
- ✅ Affichage des informations d'organisation
- ✅ Routes protégées par organisation

### 3. Système de rôles et permissions
- ✅ 5 rôles définis : admin, agent, supervisor, client_c, client_business
- ✅ Permissions granulaires par rôle
- ✅ Vérification des permissions dans les composants
- ✅ Routes protégées par permission

### 4. Formulaire d'inscription avec choix du type de client
- ✅ Sélection entre Client C (individuel) et Client Business (entreprise)
- ✅ Mise à jour des métadonnées utilisateur
- ✅ Redirection appropriée après inscription

### 5. Interface utilisateur
- ✅ Composant de profil utilisateur avec dropdown
- ✅ Affichage des informations utilisateur et organisation
- ✅ Modal de gestion du profil
- ✅ Intégration dans la sidebar

## Rôles et permissions

### Admin
- Accès complet à toutes les fonctionnalités
- Gestion des utilisateurs et organisations

### Agent
- `view_assigned_vehicles` - Voir les véhicules assignés
- `view_assigned_drivers` - Voir les chauffeurs assignés
- `view_reports` - Voir les rapports
- `view_tracking` - Voir le suivi

### Supervisor
- `view_team_vehicles` - Voir les véhicules de l'équipe
- `view_team_drivers` - Voir les chauffeurs de l'équipe
- `view_team_reports` - Voir les rapports de l'équipe
- `manage_team_maintenance` - Gérer la maintenance de l'équipe
- `view_team_tracking` - Voir le suivi de l'équipe

### Client C (Individuel)
- `view_own_vehicles` - Voir ses propres véhicules
- `view_own_drivers` - Voir ses propres chauffeurs
- `view_own_reports` - Voir ses propres rapports
- `view_own_tracking` - Voir son propre suivi

### Client Business
- `view_organization_vehicles` - Voir les véhicules de l'organisation
- `view_organization_drivers` - Voir les chauffeurs de l'organisation
- `view_organization_reports` - Voir les rapports de l'organisation
- `view_organization_tracking` - Voir le suivi de l'organisation
- `manage_organization_subscriptions` - Gérer les abonnements de l'organisation

## Configuration requise

### Variables d'environnement
```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_votre_cle_publique_ici
```

### Configuration Clerk
1. Créer un compte sur [clerk.com](https://clerk.com)
2. Créer une nouvelle application
3. Configurer les organisations
4. Activer les métadonnées utilisateur
5. Configurer les URLs de redirection

## Utilisation

### Vérifier les permissions
```javascript
import { usePermission } from '../components/ClerkProtectedRoute';

const canViewVehicles = usePermission('view_own_vehicles');
```

### Vérifier les rôles
```javascript
import { useRole } from '../components/ClerkProtectedRoute';

const isAdmin = useRole('admin');
```

### Route protégée
```javascript
import { ClerkProtectedRoute } from '../components/ClerkProtectedRoute';

<ClerkProtectedRoute requiredPermission="view_own_vehicles">
  <Vehicles />
</ClerkProtectedRoute>
```

## Prochaines étapes (AUTH-2 à AUTH-5)

- **AUTH-2** : Ajouter middleware JWT Clerk côté Spring Boot
- **AUTH-3** : Ajouter gestion des rôles (admin, agent, superviseur)
- **AUTH-4** : Vérifier et restreindre l'accès aux ressources par user_id/organization_id
- **AUTH-5** : Formulaire inscription avec choix : Client C ou Client Business (✅ Déjà implémenté)

## Tests

Pour tester l'intégration :

1. Créer un fichier `.env` avec votre clé publique Clerk
2. Lancer l'application : `npm run dev`
3. Tester l'inscription et la connexion
4. Vérifier les permissions sur différentes pages
5. Tester la gestion des organisations

## Notes importantes

- L'ancien système d'authentification (`AuthContext.jsx`) est conservé pour compatibilité
- Les métadonnées utilisateur sont stockées dans Clerk
- Les permissions sont vérifiées côté client (à renforcer côté serveur dans AUTH-2)
- L'interface est responsive et supporte le mode sombre 