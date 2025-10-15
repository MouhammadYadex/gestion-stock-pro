<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Application de Gestion de Stock - Instructions Copilot

Cette application est construite avec React et Firebase pour la gestion de stock.

## Technologies utilisées :
- **React** avec Vite pour l'interface utilisateur
- **Firebase Auth** pour l'authentification
- **Firestore** pour la base de données NoSQL
- **Tailwind CSS** pour le styling
- **Lucide React** pour les icônes

## Structure de l'application :
- `/src/config/firebase.js` - Configuration Firebase
- `/src/contexts/AuthContext.jsx` - Contexte d'authentification
- `/src/components/Login.jsx` - Composant de connexion/inscription
- `/src/components/Dashboard.jsx` - Tableau de bord principal
- `/src/App.jsx` - Composant racine

## Fonctionnalités principales :
1. **Authentification** : Connexion et inscription avec email/password
2. **Gestion des produits** : CRUD complet (Create, Read, Update, Delete)
3. **Suivi du stock** : Quantités actuelles et quantités minimales
4. **Alertes** : Notifications quand le stock est faible
5. **Recherche** : Filtrage des produits par nom ou catégorie
6. **Statistiques** : Vue d'ensemble avec métriques clés

## Conseils pour le développement :
- Utilisez les hooks Firebase pour les opérations en temps réel
- Respectez les conventions Tailwind pour le styling
- Gérez les erreurs avec try/catch pour les opérations Firebase
- Utilisez des composants React fonctionnels avec hooks
