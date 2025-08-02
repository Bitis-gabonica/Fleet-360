# Fleet Management API - Backend Spring Boot

## 🚀 **AUTH-2 : Middleware JWT Clerk côté Spring Boot**

### **Structure du Projet**

```
backend/
└── fleet-management-api/
    ├── src/
    │   ├── main/
    │   │   ├── java/com/fleet360/api/
    │   │   │   ├── config/          # Configuration Spring Boot
    │   │   │   ├── controller/      # Contrôleurs REST
    │   │   │   ├── dto/            # Data Transfer Objects
    │   │   │   ├── entity/         # Entités JPA
    │   │   │   ├── repository/     # Repositories Spring Data
    │   │   │   ├── service/        # Services métier
    │   │   │   ├── security/       # Sécurité et JWT
    │   │   │   ├── exception/      # Gestion d'exceptions
    │   │   │   └── util/           # Utilitaires
    │   │   └── resources/
    │   │       └── application.yml # Configuration
    │   └── test/
    └── pom.xml
```

### **Entités JPA Créées**

#### 1. **User** - Utilisateurs Clerk
- `clerkUserId` : ID unique Clerk
- `organizationId` : ID de l'organisation
- `role` : ADMIN, AGENT, SUPERVISOR, CLIENT_C, CLIENT_BUSINESS
- `clientType` : INDIVIDUAL, BUSINESS

#### 2. **Vehicle** - Véhicules avec Multi-tenant
- `registrationNumber` : Plaque d'immatriculation
- `organizationId` : Filtrage par organisation
- `tenantType` et `tenantId` : Support multi-tenant
- Relations : User, Device, Telemetry, Driver

#### 3. **Device** - Appareils GPS et Capteurs
- `imei` : Identifiant unique
- `type` : GPS_TRACKER, TPMS_SENSOR, FUEL_SENSOR, etc.
- `status` : ACTIVE, INACTIVE, MAINTENANCE, RETIRED

#### 4. **Telemetry** - Données de Télémétrie
- Position GPS (latitude, longitude)
- Vitesse, direction, carburant
- Pression des pneus, température moteur
- Données brutes pour Traccar

#### 5. **Driver** - Chauffeurs
- Informations personnelles
- Permis de conduire
- Statut et disponibilité

### **Configuration**

#### **Base de Données**
- PostgreSQL pour la production
- H2 pour les tests
- Configuration multi-tenant avec `organization_id`

#### **Sécurité**
- JWT Clerk pour l'authentification
- Filtrage par organisation
- Rôles et permissions

#### **CORS**
- Configuration pour le frontend React
- Ports 5173-5176 pour le développement

### **Prochaines Étapes**

1. **Créer les Repositories** (API-1)
2. **Implémenter le Middleware JWT Clerk** (AUTH-2)
3. **Créer les Services** (API-1)
4. **Implémenter les Contrôleurs REST** (API-3)
5. **Ajouter le filtrage multi-tenant** (API-4)

### **Commandes Maven**

```bash
# Compiler le projet
mvn clean compile

# Lancer les tests
mvn test

# Démarrer l'application
mvn spring-boot:run

# Package JAR
mvn clean package
```

### **Variables d'Environnement**

```bash
# Clerk Configuration
CLERK_JWT_SECRET=your-clerk-jwt-secret
CLERK_ISSUER=https://clerk.your-domain.com
CLERK_API_KEY=your-clerk-api-key

# Database
DATABASE_URL=jdbc:postgresql://localhost:5432/fleet360_dev
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
```

### **Endpoints Prévus**

- `GET /api/vehicles` - Liste des véhicules (filtrée par org)
- `POST /api/vehicles` - Créer un véhicule
- `GET /api/telemetries` - Données de télémétrie
- `POST /api/gps/push` - Réception données Traccar
- `GET /api/drivers` - Liste des chauffeurs
- `GET /api/devices` - Liste des appareils

### **Sécurité Multi-Tenant**

Chaque endpoint vérifiera :
1. **Authentification JWT Clerk**
2. **Autorisation par rôle**
3. **Filtrage par `organization_id`**
4. **Validation des permissions**

---

**Status** : ✅ Entités JPA créées | 🔄 En cours : Middleware JWT 