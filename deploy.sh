#!/bin/bash

# Configuration
VPS_IP="164.68.98.49"
VPS_USER="root"
DOMAIN="fleet360.keblink.com"
WEB_DIR="/var/www/fleet360-demo"

echo "🚀 Déploiement de Fleet360..."

# 1. Build l'application
echo "📦 Construction de l'application..."
npm run build

# 2. Créer le dossier sur le VPS
echo "📂 Création du dossier web..."
ssh $VPS_USER@$VPS_IP "sudo mkdir -p $WEB_DIR && sudo chown -R $VPS_USER:$VPS_USER $WEB_DIR"

# 3. Transférer les fichiers
echo "📤 Transfert des fichiers..."
rsync -avz --delete dist/ $VPS_USER@$VPS_IP:$WEB_DIR/

# 4. Configurer Nginx
echo "⚙️ Configuration Nginx..."
scp nginx-fleet360-demo.conf $VPS_USER@$VPS_IP:/tmp/
ssh $VPS_USER@$VPS_IP "sudo cp /tmp/nginx-fleet360-demo.conf /etc/nginx/sites-available/fleet360-demo && sudo ln -sf /etc/nginx/sites-available/fleet360-demo /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx"

echo "✅ Déploiement terminé !"
echo "🌐 Votre site est accessible sur: http://$DOMAIN"
echo ""
echo "🔒 Pour HTTPS, lancez: sudo certbot --nginx -d $DOMAIN" 