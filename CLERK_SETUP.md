# Configuration Clerk pour Fleet360

## Étapes de configuration

### 1. Créer un compte Clerk
1. Allez sur [clerk.com](https://clerk.com)
2. Créez un nouveau compte
3. Créez une nouvelle application

### 2. Configuration de l'application Clerk
1. Dans le dashboard Clerk, allez dans "API Keys"
2. Copiez votre "Publishable Key"
3. Créez un fichier `.env` à la racine du projet avec :
   ```
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_votre_cle_publique_ici
   ```

### 3. Configuration des organisations
1. Dans le dashboard Clerk, allez dans "Organizations"
2. Activez les organisations
3. Configurez les rôles par défaut

### 4. Configuration des métadonnées utilisateur
1. Dans le dashboard Clerk, allez dans "Users"
2. Activez les métadonnées publiques et privées
3. Ajoutez les champs suivants :
   - `role` (string) - Rôle de l'utilisateur
   - `clientType` (string) - Type de client (individual/business)

### 5. Configuration des redirections
1. Dans le dashboard Clerk, allez dans "Paths"
2. Configurez les URLs de redirection :
   - After sign in: `/dashboard`
   - After sign up: `/client-type-selection`
   - After sign out: `/login`

## Rôles disponibles

- `admin` - Administrateur système
- `agent` - Agent de terrain
- `supervisor` - Superviseur
- `client_c` - Client individuel
- `client_business` - Client entreprise

## Permissions par rôle

### Admin
- Toutes les permissions

### Agent
- `view_assigned_vehicles`
- `view_assigned_drivers`
- `view_reports`
- `view_tracking`

### Supervisor
- `view_team_vehicles`
- `view_team_drivers`
- `view_team_reports`
- `manage_team_maintenance`
- `view_team_tracking`

### Client C (Individuel)
- `view_own_vehicles`
- `view_own_drivers`
- `view_own_reports`
- `view_own_tracking`

### Client Business
- `view_organization_vehicles`
- `view_organization_drivers`
- `view_organization_reports`
- `view_organization_tracking`
- `manage_organization_subscriptions`

## Utilisation dans le code

### Vérifier les permissions
```javascript
import { usePermission } from '../components/ClerkProtectedRoute';

const MyComponent = () => {
  const canViewVehicles = usePermission('view_own_vehicles');
  
  if (!canViewVehicles) {
    return <div>Accès refusé</div>;
  }
  
  return <div>Contenu protégé</div>;
};
```

### Vérifier les rôles
```javascript
import { useRole } from '../components/ClerkProtectedRoute';

const MyComponent = () => {
  const isAdmin = useRole('admin');
  
  if (isAdmin) {
    return <div>Interface administrateur</div>;
  }
  
  return <div>Interface utilisateur</div>;
};
```

### Route protégée
```javascript
import { ClerkProtectedRoute } from '../components/ClerkProtectedRoute';

<ClerkProtectedRoute requiredPermission="view_own_vehicles">
  <Vehicles />
</ClerkProtectedRoute>
```

## Déploiement

1. Configurez les variables d'environnement sur votre plateforme de déploiement
2. Assurez-vous que les URLs de redirection sont correctes pour votre domaine
3. Testez l'authentification en production

## Support

Pour plus d'informations, consultez la [documentation Clerk](https://clerk.com/docs). 