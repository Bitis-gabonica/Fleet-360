# 🚗 Fleet360 - Système de Gestion de Flotte

## 📋 **Description**

Fleet360 est une application complète de gestion de flotte de véhicules avec authentification Clerk, backend Spring Boot, et interface React moderne.

## 🏗️ **Architecture**

- **Frontend** : React + Vite + Tailwind CSS + Clerk Authentication
- **Backend** : Spring Boot + JPA + PostgreSQL/H2 + JWT
- **Base de données** : PostgreSQL (production) / H2 (développement)
- **Authentification** : Clerk.com

## 🚀 **Prérequis**

### **Système**
- Node.js 18+ 
- Java 17+
- Maven 3.8+
- PostgreSQL 14+ (optionnel pour le développement)

### **Comptes Externes**
- [Clerk.com](https://clerk.com) - Pour l'authentification

## 📦 **Installation**

### **1. Cloner le Projet**
```bash
git clone <repository-url>
cd fleet-management
```

### **2. Configuration Frontend**

#### **Installer les Dépendances**
```bash
npm install
```

#### **Configuration Clerk**
1. Créer un compte sur [Clerk.com](https://clerk.com)
2. Créer une nouvelle application
3. Copier la **Publishable Key** depuis le dashboard Clerk
4. Créer le fichier `.env` à la racine du projet :

```bash
# .env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_votre_cle_publique_clerk
```

#### **Configuration des Rôles et Permissions**
Suivre le guide dans `CLERK_SETUP.md` pour configurer :
- Rôles utilisateurs (admin, agent, supervisor, client_c, client_business)
- Permissions par rôle
- Redirections après connexion/inscription

### **3. Configuration Backend**

#### **Installer les Dépendances**
```bash
cd backend/fleet-management-api
mvn clean install
```

#### **Configuration Base de Données**

**Option A : PostgreSQL (Recommandé)**
```bash
# Créer la base de données
createdb fleet360_db

# Créer l'utilisateur (si nécessaire)
createuser postgres
psql -c "ALTER USER postgres WITH PASSWORD 'postgres';"
```

**Option B : H2 (Développement rapide)**
- Aucune configuration requise
- Base de données en mémoire automatique

#### **Configuration Clerk Backend**
1. Copier la **Secret Key** depuis le dashboard Clerk
2. Modifier `backend/fleet-management-api/src/main/resources/application.yml` :

```yaml
clerk:
  jwt-issuer: https://clerk.votre-domaine.com
  secret-key: sk_test_votre_cle_secrete_clerk
```

## 🏃‍♂️ **Lancement**

### **1. Démarrer le Backend**
```bash
# Depuis la racine du projet
cd backend/fleet-management-api

# Avec PostgreSQL
mvn spring-boot:run

# Avec H2 (base de données en mémoire)
mvn spring-boot:run -Dspring-boot.run.profiles=test
```

**URL Backend** : http://localhost:8080/api

### **2. Démarrer le Frontend**
```bash
# Depuis la racine du projet
npm run dev
```

**URL Frontend** : http://localhost:5173

## 🧪 **Tests**

### **Backend**
```bash
cd backend/fleet-management-api
mvn test
```

### **Frontend**
```bash
npm run test
```

## 📁 **Structure du Projet**

```
fleet-management/
├── src/                          # Frontend React
│   ├── components/               # Composants réutilisables
│   ├── pages/                    # Pages de l'application
│   ├── contexts/                 # Contextes React (Auth, Theme)
│   ├── config/                   # Configuration (Clerk)
│   ├── hooks/                    # Hooks personnalisés
│   └── utils/                    # Utilitaires
├── backend/
│   └── fleet-management-api/     # Backend Spring Boot
│       ├── src/main/java/
│       │   └── com/fleet360/api/
│       │       ├── controller/   # Contrôleurs REST
│       │       ├── entity/       # Entités JPA
│       │       ├── repository/   # Repositories Spring Data
│       │       ├── service/      # Services métier
│       │       ├── security/     # Sécurité JWT
│       │       └── config/       # Configuration Spring
│       └── src/main/resources/   # Fichiers de configuration
├── public/                       # Assets statiques
├── .env                          # Variables d'environnement
├── package.json                  # Dépendances frontend
└── README.md                     # Ce fichier
```

## 🔧 **Configuration Développement**

### **Variables d'Environnement Frontend**
```bash
# .env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_API_BASE_URL=http://localhost:8080/api
```

### **Configuration Backend**
```yaml
# application.yml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/fleet360_db
    username: postgres
    password: postgres
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true

clerk:
  jwt-issuer: https://clerk.votre-domaine.com
  secret-key: sk_test_...
```

## 🚨 **Problèmes Courants**

### **Frontend**
1. **Erreur Clerk** : Vérifier la clé publique dans `.env`
2. **Erreur API** : Vérifier que le backend est démarré sur le port 8080
3. **Erreur de build** : Supprimer `node_modules` et relancer `npm install`

### **Backend**
1. **Erreur PostgreSQL** : Vérifier que PostgreSQL est démarré
2. **Erreur JWT** : Vérifier la configuration Clerk dans `application.yml`
3. **Erreur de port** : Vérifier qu'aucun autre service n'utilise le port 8080

### **Base de Données**
1. **Erreur de connexion** : Vérifier les credentials PostgreSQL
2. **Tables manquantes** : Vérifier `ddl-auto: update` dans la configuration
3. **Erreur H2** : Utiliser le profil `test` pour H2 en mémoire

## 📚 **Documentation**

- **CLERK_SETUP.md** - Configuration détaillée de Clerk
- **AUTH-1_CHANGES.md** - Changements du sprint AUTH-1
- **backend/AUTH-2_PROGRESS.md** - Progression du sprint AUTH-2
- **backend/README.md** - Documentation spécifique au backend

## 🔄 **Workflow de Développement**

### **1. Nouvelle Fonctionnalité**
```bash
git checkout -b feature/nom-feature
# Développer...
git add .
git commit -m "feat: description de la feature"
git push origin feature/nom-feature
```

### **2. Correction de Bug**
```bash
git checkout -b fix/nom-bug
# Corriger...
git add .
git commit -m "fix: description du bug"
git push origin fix/nom-bug
```

### **3. Sprint Planning**
- **AUTH-1** ✅ - Authentification Frontend (Terminé)
- **AUTH-2** 🔄 - Authentification Backend (En cours)
- **AUTH-3** ⏳ - Gestion des rôles
- **AUTH-4** ⏳ - Restriction d'accès
- **AUTH-5** ⏳ - Formulaire d'inscription

## 🛠️ **Outils de Développement**

### **Frontend**
- **DevTools** : React Developer Tools
- **Linting** : ESLint + Prettier
- **Build** : Vite
- **Testing** : Vitest

### **Backend**
- **IDE** : IntelliJ IDEA / Eclipse / VS Code
- **API Testing** : Postman / Insomnia
- **Database** : pgAdmin (PostgreSQL) / H2 Console
- **Build** : Maven

## 📞 **Support**

Pour toute question ou problème :
1. Consulter la documentation dans les fichiers `.md`
2. Vérifier les logs d'erreur
3. Consulter les issues GitHub
4. Contacter l'équipe de développement

---

**🎉 Bon développement avec Fleet360 !**
