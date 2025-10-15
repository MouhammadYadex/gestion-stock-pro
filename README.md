# 📦 Application de Gestion de Stock

Une application moderne de gestion de stock construite avec React et Firebase.

## ✨ Fonctionnalités

- 🔐 **Authentification sécurisée** avec Firebase Auth
- 📊 **Tableau de bord interactif** avec statistiques en temps réel
- 📦 **Gestion complète des produits** (ajout, modification, suppression)
- 🔍 **Recherche et filtrage** des produits
- ⚠️ **Alertes de stock faible** automatiques
- 📱 **Interface responsive** adaptée à tous les écrans
- 💰 **Calcul de valeur** du stock automatique

## 🚀 Démarrage rapide

### Prérequis

- Node.js 16+ installé
- Un compte Firebase (gratuit)

### Installation

1. **Clonez le projet**
   ```bash
   git clone <votre-repo>
   cd tretverbe
   ```

2. **Installez les dépendances**
   ```bash
   npm install
   ```

3. **Configurez Firebase**
   - Consultez le fichier `FIREBASE_SETUP.md` pour la configuration détaillée
   - Remplacez les clés dans `src/config/firebase.js`

4. **Lancez l'application**
   ```bash
   npm run dev
   ```

5. **Ouvrez votre navigateur**
   - Accédez à `http://localhost:5173`

## 🏗️ Technologies utilisées

- **Frontend :** React 18, Vite
- **Styling :** Tailwind CSS
- **Backend :** Firebase (Auth + Firestore)
- **Icônes :** Lucide React
- **État :** React Context API

## 📁 Structure du projet

```
src/
├── components/           # Composants React
│   ├── Dashboard.jsx    # Tableau de bord principal
│   └── Login.jsx        # Authentification
├── contexts/            # Contextes React
│   └── AuthContext.jsx  # Gestion de l'authentification
├── config/             # Configuration
│   └── firebase.js     # Configuration Firebase
├── App.jsx             # Composant racine
└── index.css           # Styles globaux
```

## 🔧 Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Crée le build de production
- `npm run preview` - Prévisualise le build de production

## 📝 Utilisation

### Première connexion

1. Créez un compte avec votre email et mot de passe
2. Vous serez automatiquement connecté au tableau de bord

### Gestion des produits

1. **Ajouter un produit :** Cliquez sur "Ajouter un produit"
2. **Modifier un produit :** Cliquez sur l'icône crayon
3. **Supprimer un produit :** Cliquez sur l'icône poubelle
4. **Ajuster le stock :** Utilisez les boutons + et - dans le tableau

### Surveillance du stock

- Les produits avec un stock faible apparaissent en rouge
- Une alerte s'affiche en haut du tableau de bord
- Définissez la quantité minimale pour chaque produit

## 🛡️ Sécurité

- Authentification requise pour accéder à l'application
- Données isolées par utilisateur
- Connexion sécurisée avec Firebase Auth

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Soumettre des pull requests

## 📄 Licence

Ce projet est sous licence MIT.

## 🆘 Support

Pour toute question ou problème :
1. Consultez le fichier `FIREBASE_SETUP.md`
2. Vérifiez la console de votre navigateur pour les erreurs
3. Assurez-vous que Firebase est correctement configuré

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
