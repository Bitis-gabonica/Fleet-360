#!/bin/bash

# Configuration
VPS_IP="164.68.98.49"
VPS_USER="root"
WEB_DIR="/var/www/fleet360-demo"

echo "🔄 Mise à jour de Fleet360..."

# 1. Build l'application
echo "📦 Construction de l'application..."
npm run build

# 2. Transférer les fichiers (avec sauvegarde)
echo "📤 Transfert des fichiers..."
ssh $VPS_USER@$VPS_IP "cp -r $WEB_DIR $WEB_DIR.backup.$(date +%Y%m%d_%H%M%S)"
rsync -avz --delete dist/ $VPS_USER@$VPS_IP:$WEB_DIR/

echo "✅ Mise à jour terminée !"
echo "🌐 Site mis à jour : https://fleet360.keblink.com"
echo "💾 Sauvegarde créée sur le serveur" 