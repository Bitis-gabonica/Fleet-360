# 📝 **Guide des Commits - Fleet360**

## 🎯 **Convention de Nommage des Commits**

### **Format**
```
<type>(<scope>): <description>

[body optionnel]

[footer optionnel]
```

### **Types de Commits**
- **feat** : Nouvelle fonctionnalité
- **fix** : Correction de bug
- **docs** : Documentation
- **style** : Formatage, points-virgules manquants, etc.
- **refactor** : Refactoring du code
- **test** : Ajout ou modification de tests
- **chore** : Tâches de maintenance

### **Exemples**
```bash
# Nouvelle fonctionnalité
git commit -m "feat(auth): ajouter authentification Clerk"

# Correction de bug
git commit -m "fix(vehicles): corriger erreur status undefined"

# Documentation
git commit -m "docs(readme): ajouter guide d'installation"

# Refactoring
git commit -m "refactor(api): restructurer les contrôleurs"

# Test
git commit -m "test(backend): ajouter tests pour AuthController"
```

## 🌿 **Workflow Git**

### **1. Branches Principales**
- **main** : Code de production
- **develop** : Code de développement
- **feature/*** : Nouvelles fonctionnalités
- **fix/*** : Corrections de bugs
- **hotfix/*** : Corrections urgentes

### **2. Créer une Nouvelle Branche**
```bash
# Depuis develop
git checkout develop
git pull origin develop
git checkout -b feature/nom-feature

# Ou depuis main pour hotfix
git checkout main
git pull origin main
git checkout -b hotfix/nom-bug
```

### **3. Développement**
```bash
# Faire des commits réguliers
git add .
git commit -m "feat(scope): description"

# Pousser la branche
git push origin feature/nom-feature
```

### **4. Merge Request / Pull Request**
1. Créer une MR/PR sur GitHub/GitLab
2. Assigner des reviewers
3. Attendre l'approbation
4. Merge dans develop

## 📋 **Checklist Avant Commit**

### **Frontend**
- [ ] Code linté avec ESLint
- [ ] Tests passent
- [ ] Responsive design vérifié
- [ ] Console sans erreurs
- [ ] Variables d'environnement configurées

### **Backend**
- [ ] Code compilé avec Maven
- [ ] Tests unitaires passent
- [ ] Tests d'intégration passent
- [ ] API documentée
- [ ] Configuration validée

### **Général**
- [ ] Pas de données sensibles dans le code
- [ ] Documentation mise à jour
- [ ] Messages de commit clairs
- [ ] Code review effectuée

## 🚀 **Commandes Utiles**

### **Vérification du Code**
```bash
# Frontend
npm run lint
npm run test
npm run build

# Backend
mvn clean compile
mvn test
mvn spring-boot:run
```

### **Git Utiles**
```bash
# Voir l'état des fichiers
git status

# Voir les modifications
git diff

# Annuler les modifications d'un fichier
git checkout -- <fichier>

# Voir l'historique
git log --oneline

# Nettoyer les branches locales
git branch --merged | grep -v "\*" | xargs -n 1 git branch -d
```

## 📁 **Structure des Messages de Commit**

### **Commit Simple**
```bash
git commit -m "feat(auth): implémenter login Clerk"
```

### **Commit avec Description**
```bash
git commit -m "feat(vehicles): ajouter gestion des véhicules

- Ajouter entité Vehicle
- Créer VehicleController
- Implémenter CRUD operations
- Ajouter validation des données"
```

### **Commit avec Breaking Changes**
```bash
git commit -m "feat(api): refactoriser structure des endpoints

BREAKING CHANGE: Les endpoints /api/v1/ sont maintenant /api/v2/
Migration requise pour les clients existants."
```

## 🔄 **Workflow de Release**

### **1. Préparation Release**
```bash
git checkout develop
git pull origin develop
git checkout -b release/v1.2.0
```

### **2. Finalisation**
```bash
# Mettre à jour les versions
# Tester l'application
# Mettre à jour la documentation

git add .
git commit -m "chore(release): préparer release v1.2.0"
git push origin release/v1.2.0
```

### **3. Merge vers Main**
```bash
git checkout main
git merge release/v1.2.0
git tag v1.2.0
git push origin main --tags
```

### **4. Merge vers Develop**
```bash
git checkout develop
git merge release/v1.2.0
git push origin develop
```

## 🚨 **À Éviter**

### **❌ Mauvais Exemples**
```bash
# Trop vague
git commit -m "fix bug"

# Trop long
git commit -m "fix: corriger le problème avec la base de données qui ne se connecte pas correctement quand l'utilisateur n'a pas les bonnes permissions"

# Pas de type
git commit -m "ajouter authentification"
```

### **✅ Bonnes Pratiques**
```bash
# Clair et concis
git commit -m "fix(auth): corriger erreur connexion DB"

# Avec scope
git commit -m "feat(vehicles): ajouter filtrage par statut"

# Avec description si nécessaire
git commit -m "refactor(api): restructurer les DTOs

- Séparer les DTOs de requête et réponse
- Améliorer la validation
- Ajouter documentation OpenAPI"
```

## 📚 **Ressources**

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**🎯 Objectif : Des commits clairs et un historique Git propre !** 