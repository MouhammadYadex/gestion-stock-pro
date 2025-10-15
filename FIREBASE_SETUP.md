# Configuration Firebase

Pour utiliser cette application, vous devez configurer Firebase :

## 1. Créer un projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Cliquez sur "Ajouter un projet"
3. Suivez les étapes pour créer votre projet

## 2. Configurer Authentication

1. Dans la console Firebase, allez dans "Authentication"
2. Cliquez sur "Commencer"
3. Dans l'onglet "Sign-in method", activez "Email/Password"

## 3. Configurer Firestore Database

1. Dans la console Firebase, allez dans "Firestore Database"
2. Cliquez sur "Créer une base de données"
3. Choisissez "Commencer en mode test" pour le développement
4. Sélectionnez une localisation

## 4. Obtenir les clés de configuration

1. Dans les paramètres du projet (icône engrenage)
2. Descendez jusqu'à "Vos applications"
3. Cliquez sur "Ajouter une application" > "Web"
4. Enregistrez votre application
5. Copiez les clés de configuration

## 5. Configurer l'application

Remplacez les valeurs dans `src/config/firebase.js` :

```javascript
const firebaseConfig = {
  apiKey: "votre-api-key",
  authDomain: "votre-auth-domain",
  projectId: "votre-project-id",
  storageBucket: "votre-storage-bucket",
  messagingSenderId: "votre-messaging-sender-id",
  appId: "votre-app-id"
};
```

## 6. Règles de sécurité Firestore (optionnel)

Pour sécuriser votre base de données, ajoutez ces règles dans Firestore :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

Cela permettra à chaque utilisateur de voir uniquement ses propres produits.
