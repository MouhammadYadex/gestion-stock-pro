# 🔥 Guide de Configuration Firebase - Étape par Étape

## Étape 1 : Créer un projet Firebase

1. Allez sur https://console.firebase.google.com/
2. Cliquez sur **"Ajouter un projet"** ou **"Create a project"**
3. Donnez un nom à votre projet (ex: "gestion-stock")
4. Désactivez Google Analytics si vous n'en avez pas besoin
5. Cliquez sur **"Créer le projet"**

## Étape 2 : Activer l'authentification par email

1. Dans le menu de gauche, cliquez sur **"Authentication"**
2. Cliquez sur **"Commencer"** ou **"Get started"**
3. Allez dans l'onglet **"Sign-in method"**
4. Cliquez sur **"Email/Password"**
5. Activez l'option **"Email/Password"** (première option)
6. Cliquez sur **"Enregistrer"**

## Étape 3 : Créer une base de données Firestore

1. Dans le menu de gauche, cliquez sur **"Firestore Database"**
2. Cliquez sur **"Créer une base de données"** ou **"Create database"**
3. Choisissez **"Commencer en mode test"** (pour le développement)
   - ⚠️ Attention : En production, il faudra sécuriser les règles !
4. Choisissez une localisation proche de vous (ex: europe-west)
5. Cliquez sur **"Activer"**

## Étape 4 : Obtenir les clés de configuration

1. Cliquez sur l'icône **⚙️ (Paramètres)** à côté de "Vue d'ensemble du projet"
2. Cliquez sur **"Paramètres du projet"**
3. Descendez jusqu'à la section **"Vos applications"**
4. Cliquez sur l'icône **</>** (Web)
5. Donnez un surnom à votre application (ex: "app-web")
6. **NE COCHEZ PAS** "Firebase Hosting" pour l'instant
7. Cliquez sur **"Enregistrer l'application"**

## Étape 5 : Copier la configuration

Vous verrez un code comme celui-ci :

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "votre-projet.firebaseapp.com",
  projectId: "votre-projet",
  storageBucket: "votre-projet.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

## Étape 6 : Configurer votre application

1. Ouvrez le fichier **`src/config/firebase.js`**
2. Remplacez les valeurs par défaut par vos vraies valeurs :

```javascript
const firebaseConfig = {
  apiKey: "COLLEZ_VOTRE_API_KEY_ICI",
  authDomain: "COLLEZ_VOTRE_AUTH_DOMAIN_ICI",
  projectId: "COLLEZ_VOTRE_PROJECT_ID_ICI",
  storageBucket: "COLLEZ_VOTRE_STORAGE_BUCKET_ICI",
  messagingSenderId: "COLLEZ_VOTRE_MESSAGING_SENDER_ID_ICI",
  appId: "COLLEZ_VOTRE_APP_ID_ICI"
};
```

3. Sauvegardez le fichier

## Étape 7 : Tester l'application

1. Dans le terminal, assurez-vous que le serveur de développement est lancé :
   ```bash
   npm run dev
   ```

2. Ouvrez votre navigateur à l'adresse indiquée (généralement http://localhost:5173)

3. Créez un compte de test avec n'importe quel email et mot de passe

4. Vous devriez voir le tableau de bord !

## 🔒 Étape 8 (IMPORTANT) : Sécuriser en production

Quand vous serez prêt à déployer en production, changez les règles Firestore :

1. Allez dans **Firestore Database** > **Règles**
2. Remplacez par :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les produits sont privés à chaque utilisateur
    match /products/{productId} {
      allow read, write: if request.auth != null && 
                         request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
                    request.auth.uid == request.resource.data.userId;
    }
  }
}
```

3. Cliquez sur **"Publier"**

## ✅ Vérification

Votre configuration est correcte si :
- ✅ Vous pouvez créer un compte
- ✅ Vous pouvez vous connecter
- ✅ Vous pouvez ajouter des produits
- ✅ Les produits s'affichent dans le tableau

## 📑 Étape 9 : Créer les index Firestore (IMPORTANT)

Pour que l'application fonctionne correctement, vous devez créer 3 index composites :

### Méthode automatique (Recommandée) :

Quand vous verrez une erreur dans la console du navigateur mentionnant "The query requires an index", cliquez simplement sur le lien fourni dans l'erreur. Firebase créera automatiquement l'index.

### Méthode manuelle :

1. Allez dans **Firestore Database** > **Index** > **Index composites**
2. Cliquez sur **"Créer un index"**
3. Créez ces 3 index :

#### Index 1 : products
- Collection : `products`
- Champs :
  - `userId` : Ascending
  - `name` : Ascending
- Statut de la requête : Collection

#### Index 2 : categories
- Collection : `categories`
- Champs :
  - `userId` : Ascending
  - `name` : Ascending
- Statut de la requête : Collection

#### Index 3 : suppliers
- Collection : `suppliers`
- Champs :
  - `userId` : Ascending
  - `name` : Ascending
- Statut de la requête : Collection

⏱️ **Note** : La création des index peut prendre 2-5 minutes. Vous verrez le statut passer de "Building" à "Enabled".

## 🆘 Problèmes courants

### Erreur "The query requires an index"
- **Solution** : Cliquez sur le lien dans l'erreur ou créez les index manuellement (voir Étape 9)
- Les index sont nécessaires pour trier les données par nom

### Erreur "Firebase: Error (auth/...)
- Vérifiez que l'authentification par email est activée

### Erreur "Missing or insufficient permissions"
- Vérifiez que Firestore est en mode test
- Ou vérifiez les règles de sécurité

### L'application ne se connecte pas
- Vérifiez que toutes les clés sont bien copiées dans firebase.js
- Vérifiez qu'il n'y a pas d'espaces ou de guillemets en trop

### Les données ne s'affichent pas après connexion
- Vérifiez que les index sont créés et activés (statut "Enabled")
- Attendez quelques minutes si les index sont en cours de création

## 📚 Ressources utiles

- Documentation Firebase : https://firebase.google.com/docs
- Console Firebase : https://console.firebase.google.com/
- Support Firebase : https://firebase.google.com/support
