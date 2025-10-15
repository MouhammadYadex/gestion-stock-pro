# 🚀 Guide de Publication sur GitHub

## Étape 1 : Vérifier que firebase.js est protégé

Avant de publier, assurez-vous que `src/config/firebase.js` est dans `.gitignore` ✅

Le fichier `.gitignore` contient déjà cette ligne :
```
src/config/firebase.js
```

## Étape 2 : Créer un dépôt sur GitHub

1. Allez sur [GitHub](https://github.com)
2. Cliquez sur le **+** en haut à droite
3. Sélectionnez **"New repository"**
4. Remplissez :
   - **Repository name** : `gestion-stock-pro` (ou autre nom)
   - **Description** : `Application professionnelle de gestion de stock avec React et Firebase`
   - **Public** ou **Private** (votre choix)
   - **NE COCHEZ PAS** "Initialize with README" (on a déjà un README)
5. Cliquez sur **"Create repository"**

## Étape 3 : Initialiser Git et pousser le code

Ouvrez le terminal dans votre projet et exécutez :

```bash
# 1. Initialiser Git (si pas déjà fait)
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Faire le premier commit
git commit -m "🎉 Initial commit - Application de gestion de stock professionnelle"

# 4. Ajouter le dépôt distant (remplacez VOTRE_USERNAME par votre nom d'utilisateur GitHub)
git remote add origin https://github.com/VOTRE_USERNAME/gestion-stock-pro.git

# 5. Renommer la branche en main (si nécessaire)
git branch -M main

# 6. Pousser le code
git push -u origin main
```

## Étape 4 : Configuration pour les collaborateurs

Créez un fichier `.env.example` pour documenter les variables nécessaires (si vous utilisez des variables d'environnement).

## Étape 5 : Mettre à jour le README

Dans votre dépôt GitHub, le README.md s'affichera automatiquement avec toutes les instructions d'installation.

## ⚠️ IMPORTANT : Sécurité

### ✅ Ce qui est protégé (dans .gitignore)
- `src/config/firebase.js` - Vos clés Firebase
- `.env` - Variables d'environnement
- `node_modules/` - Dépendances
- `dist/` - Build de production

### ✅ Ce qui est publié
- `src/config/firebase.example.js` - Template de configuration
- Tout le code source
- Documentation (README, guides)
- Configuration Vite, Tailwind, etc.

## 🔄 Commandes Git utiles

```bash
# Voir le statut des fichiers
git status

# Ajouter des modifications
git add .

# Commit avec message
git commit -m "✨ Ajout de nouvelles fonctionnalités"

# Pousser les changements
git push

# Tirer les derniers changements
git pull

# Voir l'historique
git log --oneline

# Créer une nouvelle branche
git checkout -b nom-de-branche

# Changer de branche
git checkout main
```

## 📝 Conventions de commit

Utilisez des émojis pour clarifier vos commits :

- `🎉` `:tada:` - Initial commit
- `✨` `:sparkles:` - Nouvelle fonctionnalité
- `🐛` `:bug:` - Correction de bug
- `📝` `:memo:` - Documentation
- `💄` `:lipstick:` - UI/Style
- `🔥` `:fire:` - Suppression de code
- `🚀` `:rocket:` - Performance
- `🔒` `:lock:` - Sécurité
- `♻️` `:recycle:` - Refactoring

Exemples :
```bash
git commit -m "✨ Ajout du système de rapports CSV"
git commit -m "🐛 Correction du bug d'affichage des catégories"
git commit -m "📝 Mise à jour du guide Firebase"
```

## 🌿 Workflow Git recommandé

### Pour travailler sur une nouvelle fonctionnalité :

```bash
# 1. Créer une branche
git checkout -b feature/nom-fonctionnalite

# 2. Faire vos modifications
# ... coder ...

# 3. Commiter
git add .
git commit -m "✨ Description de la fonctionnalité"

# 4. Pousser la branche
git push -u origin feature/nom-fonctionnalite

# 5. Sur GitHub, créer une Pull Request
# 6. Merger dans main
# 7. Revenir à main
git checkout main
git pull
```

## 🔗 Clone du projet

Pour quelqu'un qui veut utiliser votre projet :

```bash
# 1. Cloner
git clone https://github.com/VOTRE_USERNAME/gestion-stock-pro.git

# 2. Entrer dans le dossier
cd gestion-stock-pro

# 3. Installer les dépendances
npm install

# 4. Copier et configurer Firebase
cp src/config/firebase.example.js src/config/firebase.js
# Puis éditer firebase.js avec les vraies clés

# 5. Lancer l'app
npm run dev
```

## 📦 Fichiers importants sur GitHub

Votre dépôt contiendra :
- ✅ `README.md` - Documentation principale
- ✅ `GUIDE_FIREBASE.md` - Guide de configuration Firebase
- ✅ `FIRESTORE_INDEX_FIX.md` - Solution pour les index
- ✅ `PRODUCTION_CHECKLIST.md` - Checklist de déploiement
- ✅ `GITHUB_GUIDE.md` - Ce guide
- ✅ `package.json` - Dépendances
- ✅ `.gitignore` - Fichiers ignorés
- ✅ `src/` - Code source complet
- ✅ `public/` - Assets publics

## 🎯 Après la publication

1. Ajoutez des **topics** à votre dépôt :
   - `react`
   - `firebase`
   - `inventory-management`
   - `stock-management`
   - `tailwindcss`
   - `vite`

2. Créez une **description** attractive :
   ```
   📦 Application professionnelle de gestion de stock avec React, Firebase, et Tailwind CSS
   ```

3. Ajoutez une **image de couverture** (screenshot de l'app)

4. Créez une **page GitHub Pages** pour la démo (optionnel)

## 🌐 Partage du projet

URL de votre dépôt :
```
https://github.com/VOTRE_USERNAME/gestion-stock-pro
```

Badge pour le README :
```markdown
![GitHub stars](https://img.shields.io/github/stars/VOTRE_USERNAME/gestion-stock-pro?style=social)
![GitHub forks](https://img.shields.io/github/forks/VOTRE_USERNAME/gestion-stock-pro?style=social)
```

## 🤝 Contribution

Si vous voulez accepter des contributions, créez un fichier `CONTRIBUTING.md` avec les règles.

## 📄 Licence

Le projet utilise la licence MIT (déjà mentionné dans le README).

---

**Félicitations !** 🎉 Votre projet est maintenant sur GitHub et prêt à être partagé !
