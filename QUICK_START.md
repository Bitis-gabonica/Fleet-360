# ⚡ **Démarrage Rapide - Fleet360**

## 🎯 **Pour les Nouveaux Développeurs**

Ce guide vous permettra de démarrer rapidement avec Fleet360 en moins de 10 minutes !

## 📋 **Prérequis (5 min)**

### **1. Installer les Outils**
```bash
# Node.js 18+
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Java 17+
# macOS
brew install openjdk@17

# Ubuntu/Debian
sudo apt update
sudo apt install openjdk-17-jdk

# Windows
# Télécharger depuis https://adoptium.net/
```

### **2. Vérifier les Installations**
```bash
node --version  # Doit afficher v18.x.x
java --version  # Doit afficher 17.x.x
mvn --version   # Doit afficher 3.8+
```

## 🚀 **Installation Express (3 min)**

### **1. Cloner et Configurer**
```bash
git clone <repository-url>
cd fleet-management

# Copier le fichier d'environnement
cp env.example .env
```

### **2. Configuration Clerk (2 min)**
1. Aller sur [Clerk.com](https://clerk.com)
2. Créer un compte gratuit
3. Créer une nouvelle application
4. Copier la **Publishable Key**
5. Modifier `.env` :
```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_votre_cle_ici
```

## 🏃‍♂️ **Démarrage (2 min)**

### **Option A : Script Automatique**
```bash
./start-dev.sh
```

### **Option B : Manuel**
```bash
# Terminal 1 - Backend
cd backend/fleet-management-api
mvn spring-boot:run -Dspring-boot.run.profiles=test

# Terminal 2 - Frontend
npm install
npm run dev
```

## ✅ **Vérification**

### **URLs de Test**
- **Frontend** : http://localhost:5173
- **Backend** : http://localhost:8080/api
- **Health Check** : http://localhost:8080/api/actuator/health

### **Test Rapide**
1. Ouvrir http://localhost:5173
2. Cliquer sur "Sign Up"
3. Créer un compte
4. Naviguer dans l'application

## 🎯 **Prochaines Étapes**

### **1. Explorer le Code**
```bash
# Structure frontend
ls src/
ls src/components/
ls src/pages/

# Structure backend
ls backend/fleet-management-api/src/main/java/com/fleet360/api/
```

### **2. Lire la Documentation**
- **README.md** - Guide complet
- **CLERK_SETUP.md** - Configuration Clerk
- **COMMIT_GUIDE.md** - Workflow Git
- **AUTH-1_CHANGES.md** - Sprint AUTH-1
- **backend/AUTH-2_PROGRESS.md** - Sprint AUTH-2

### **3. Première Tâche**
```bash
# Créer une branche
git checkout -b feature/ma-premiere-feature

# Modifier du code
# Tester
# Commiter
git add .
git commit -m "feat(scope): ma première fonctionnalité"
```

## 🚨 **Problèmes Courants**

### **Erreur "Clerk not configured"**
```bash
# Vérifier .env
cat .env

# Vérifier la clé Clerk
echo $VITE_CLERK_PUBLISHABLE_KEY
```

### **Erreur "Backend not responding"**
```bash
# Vérifier que le backend tourne
curl http://localhost:8080/api/actuator/health

# Redémarrer si nécessaire
cd backend/fleet-management-api
mvn spring-boot:run -Dspring-boot.run.profiles=test
```

### **Erreur "Port already in use"**
```bash
# Trouver le processus
lsof -i :8080
lsof -i :5173

# Tuer le processus
kill -9 <PID>
```

## 🛠️ **Outils Recommandés**

### **IDE/Éditeur**
- **VS Code** avec extensions :
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - Java Extension Pack
  - Spring Boot Extension Pack

### **Outils de Test**
- **Postman** - Test API
- **pgAdmin** - Base de données PostgreSQL
- **React Developer Tools** - Debug React

## 📞 **Support**

### **Documentation**
- 📖 **README.md** - Guide complet
- 🔧 **CLERK_SETUP.md** - Configuration Clerk
- 📝 **COMMIT_GUIDE.md** - Workflow Git

### **Équipe**
- 💬 Slack/Discord de l'équipe
- 📧 Email de l'équipe
- 🐛 Issues GitHub

---

**🎉 Vous êtes prêt à développer avec Fleet360 !**

**💡 Conseil : Commencez par explorer le dashboard et les pages existantes avant de coder.** 