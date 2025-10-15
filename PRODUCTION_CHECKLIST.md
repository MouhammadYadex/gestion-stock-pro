# 🚀 Checklist de Mise en Production

## ✅ Avant de déployer

### 1. Sécurité Firebase

#### a) Règles Firestore
Dans Firebase Console → Firestore Database → Règles, utilisez :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Produits - chaque utilisateur voit uniquement ses propres produits
    match /products/{productId} {
      allow read: if request.auth != null && 
                     resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                      request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && 
                               resource.data.userId == request.auth.uid;
    }
    
    // Catégories - privées par utilisateur
    match /categories/{categoryId} {
      allow read: if request.auth != null && 
                     resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                      request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && 
                               resource.data.userId == request.auth.uid;
    }
    
    // Fournisseurs - privés par utilisateur
    match /suppliers/{supplierId} {
      allow read: if request.auth != null && 
                     resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                      request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && 
                               resource.data.userId == request.auth.uid;
    }
    
    // Mouvements de stock - privés par utilisateur
    match /stock_movements/{movementId} {
      allow read: if request.auth != null && 
                     resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                      request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && 
                               resource.data.userId == request.auth.uid;
    }
  }
}
```

#### b) Règles Authentication
- ✅ Activez la vérification d'email (optionnel)
- ✅ Configurez un mot de passe minimum (minimum 6 caractères par défaut)
- ✅ Activez la récupération de mot de passe

### 2. Index Firestore

Vérifiez que ces 3 index sont créés et activés :
- ✅ `products` : userId (Ascending) + name (Ascending)
- ✅ `categories` : userId (Ascending) + name (Ascending)
- ✅ `suppliers` : userId (Ascending) + name (Ascending)

### 3. Variables d'environnement

Ne commitez JAMAIS vos clés Firebase dans Git !

Créez un fichier `.env` :
```env
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_auth_domain
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

Modifiez `src/config/firebase.js` :
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

Ajoutez `.env` dans `.gitignore` :
```
.env
.env.local
```

### 4. Build de production

```bash
npm run build
```

Testez le build :
```bash
npm run preview
```

## 🌐 Options de déploiement

### Option 1 : Firebase Hosting (Recommandé)

```bash
# Installer Firebase CLI
npm install -g firebase-tools

# Se connecter
firebase login

# Initialiser
firebase init hosting

# Répondre aux questions :
# - What do you want to use as your public directory? → dist
# - Configure as single-page app? → Yes
# - Set up automatic builds with GitHub? → No (ou Yes si vous voulez)

# Déployer
npm run build
firebase deploy
```

Votre app sera sur : `https://votre-projet.web.app`

### Option 2 : Vercel

1. Créez un compte sur [vercel.com](https://vercel.com)
2. Installez Vercel CLI :
```bash
npm i -g vercel
```
3. Déployez :
```bash
vercel
```
4. Configurez les variables d'environnement dans Vercel Dashboard

### Option 3 : Netlify

1. Créez un compte sur [netlify.com](https://netlify.com)
2. Installez Netlify CLI :
```bash
npm install -g netlify-cli
```
3. Déployez :
```bash
netlify deploy --prod
```

## 🔍 Tests avant mise en production

- [ ] Créer un compte
- [ ] Se connecter
- [ ] Ajouter un produit
- [ ] Modifier un produit
- [ ] Supprimer un produit
- [ ] Ajouter une catégorie
- [ ] Ajouter un fournisseur
- [ ] Enregistrer un mouvement de stock
- [ ] Générer un rapport
- [ ] Exporter en CSV
- [ ] Se déconnecter
- [ ] Tester sur mobile
- [ ] Tester sur différents navigateurs

## 📊 Monitoring

### Firebase Console
- Vérifiez les quotas d'utilisation
- Surveillez les erreurs dans Cloud Functions (si utilisées)
- Consultez les statistiques d'authentification

### Google Analytics (Optionnel)
Ajoutez Google Analytics pour suivre :
- Nombre d'utilisateurs actifs
- Pages les plus visitées
- Performance de l'application

## 🔐 Sauvegardes

### Firestore
Firebase fait des sauvegardes automatiques, mais vous pouvez :
1. Exporter vos données régulièrement
2. Utiliser Cloud Functions pour des backups automatiques
3. Implémenter une fonction d'export CSV (déjà fait ✅)

## 📈 Performance

### Optimisations appliquées
- ✅ Code splitting avec Vite
- ✅ Lazy loading des composants
- ✅ Listeners Firestore temps réel optimisés
- ✅ Images et assets minifiés

### À surveiller
- Temps de chargement initial
- Taille du bundle JavaScript
- Nombre de lectures/écritures Firestore

## 💰 Coûts Firebase (Plan Gratuit)

### Quotas gratuits par jour :
- **Firestore** :
  - 50,000 lectures
  - 20,000 écritures
  - 20,000 suppressions
  - 1 GB stockage

- **Authentication** :
  - 10,000 vérifications de numéro de téléphone (SMS)
  - Authentification email : ILLIMITÉ ✅

- **Hosting** :
  - 10 GB transfert par mois
  - 125,000 demandes par mois

### Estimation pour 100 utilisateurs actifs/jour :
- Lecture : ~5,000 opérations (10% du quota)
- Écriture : ~1,000 opérations (5% du quota)
- **Reste dans le plan gratuit ✅**

## 🆘 Support

### En cas de problème en production
1. Vérifiez la console Firebase pour les erreurs
2. Consultez les logs dans votre plateforme d'hébergement
3. Vérifiez les règles Firestore
4. Testez en navigation privée
5. Videz le cache du navigateur

## 📱 Progressive Web App (PWA) - À venir

Pour transformer l'app en PWA :
1. Ajoutez un service worker
2. Créez un manifest.json
3. Ajoutez des icônes pour mobile
4. Testez avec Lighthouse

## 🎯 Post-déploiement

- [ ] Tester l'URL de production
- [ ] Vérifier le certificat SSL (HTTPS)
- [ ] Tester sur mobile
- [ ] Partager avec des utilisateurs test
- [ ] Collecter les retours
- [ ] Monitorer les performances

---

## 🎉 Félicitations !

Votre application de gestion de stock est maintenant en production ! 

**URL de production** : _________________

**Date de mise en ligne** : _________________

**Version** : 2.0.0 Professional

---

Pour toute question, consultez la [documentation Firebase](https://firebase.google.com/docs) ou créez une issue sur GitHub.
