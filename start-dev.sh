#!/bin/bash

# 🚗 Fleet360 - Script de Démarrage Développement
# Usage: ./start-dev.sh

echo "🚀 Démarrage de Fleet360 en mode développement..."

# Couleurs pour les messages
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Vérifier si .env existe
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  Fichier .env manquant${NC}"
    echo -e "${BLUE}📝 Copie du fichier d'exemple...${NC}"
    cp env.example .env
    echo -e "${YELLOW}⚠️  Veuillez configurer votre fichier .env avec vos clés Clerk${NC}"
    echo -e "${BLUE}📖 Consultez CLERK_SETUP.md pour la configuration${NC}"
    exit 1
fi

# Vérifier les prérequis
echo -e "${BLUE}🔍 Vérification des prérequis...${NC}"

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    echo "Installez Node.js depuis https://nodejs.org/"
    exit 1
fi

# Vérifier Java
if ! command -v java &> /dev/null; then
    echo -e "${RED}❌ Java n'est pas installé${NC}"
    echo "Installez Java 17+ depuis https://adoptium.net/"
    exit 1
fi

# Vérifier Maven
if ! command -v mvn &> /dev/null; then
    echo -e "${RED}❌ Maven n'est pas installé${NC}"
    echo "Installez Maven depuis https://maven.apache.org/"
    exit 1
fi

echo -e "${GREEN}✅ Prérequis vérifiés${NC}"

# Installer les dépendances frontend
echo -e "${BLUE}📦 Installation des dépendances frontend...${NC}"
npm install

# Installer les dépendances backend
echo -e "${BLUE}📦 Installation des dépendances backend...${NC}"
cd backend/fleet-management-api
mvn clean install
cd ../..

# Démarrer le backend en arrière-plan
echo -e "${BLUE}🚀 Démarrage du backend...${NC}"
cd backend/fleet-management-api
mvn spring-boot:run -Dspring-boot.run.profiles=test &
BACKEND_PID=$!
cd ../..

# Attendre que le backend démarre
echo -e "${BLUE}⏳ Attente du démarrage du backend...${NC}"
sleep 10

# Vérifier que le backend répond
if curl -s http://localhost:8080/api/actuator/health > /dev/null; then
    echo -e "${GREEN}✅ Backend démarré avec succès${NC}"
else
    echo -e "${RED}❌ Erreur lors du démarrage du backend${NC}"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Démarrer le frontend
echo -e "${BLUE}🚀 Démarrage du frontend...${NC}"
npm run dev &
FRONTEND_PID=$!

# Attendre que le frontend démarre
sleep 5

echo -e "${GREEN}🎉 Fleet360 démarré avec succès !${NC}"
echo -e "${BLUE}📱 Frontend: http://localhost:5173${NC}"
echo -e "${BLUE}🔧 Backend: http://localhost:8080/api${NC}"
echo -e "${BLUE}📊 Health Check: http://localhost:8080/api/actuator/health${NC}"
echo ""
echo -e "${YELLOW}💡 Pour arrêter les services, utilisez Ctrl+C${NC}"

# Fonction de nettoyage
cleanup() {
    echo -e "${BLUE}🛑 Arrêt des services...${NC}"
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo -e "${GREEN}✅ Services arrêtés${NC}"
    exit 0
}

# Capturer Ctrl+C
trap cleanup SIGINT

# Attendre indéfiniment
wait 