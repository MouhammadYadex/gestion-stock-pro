# 🔧 Solution Rapide : Erreur d'Index Firestore

## ❌ Erreur rencontrée

```
FirebaseError: [code=failed-precondition]: The query requires an index.
```

## ✅ Solution en 3 clics

### Option 1 : Automatique (Le plus rapide) ⚡

1. **Ouvrez la console du navigateur** (F12)
2. **Trouvez l'erreur** avec le texte "The query requires an index"
3. **Cliquez sur le lien** dans l'erreur (il commence par `https://console.firebase.google.com/...`)
4. Cliquez sur **"Créer l'index"** / **"Create index"**
5. Attendez 2-3 minutes
6. Rafraîchissez votre application

### Option 2 : Manuel

Allez sur Firebase Console et créez ces 3 index :

#### 📦 Index 1 : Products
```
Collection: products
Champs:
  - userId (Ascending)
  - name (Ascending)
```

#### 📁 Index 2 : Categories  
```
Collection: categories
Champs:
  - userId (Ascending)
  - name (Ascending)
```

#### 🚚 Index 3 : Suppliers
```
Collection: suppliers
Champs:
  - userId (Ascending)
  - name (Ascending)
```

## 📍 Comment créer un index manuellement

1. Allez sur [Firebase Console](https://console.firebase.google.com)
2. Sélectionnez votre projet **gestion-stock-1011c**
3. Menu de gauche → **Firestore Database**
4. Onglet **Index** (ou **Indexes**)
5. Cliquez sur **"Créer un index"** / **"Create index"**
6. Remplissez les champs comme indiqué ci-dessus
7. Cliquez sur **"Créer"** / **"Create"**
8. Répétez pour les 3 index

## ⏱️ Temps d'attente

- La création d'un index prend **2-5 minutes**
- Vous verrez le statut :
  - 🔄 **Building** → En cours de création
  - ✅ **Enabled** → Prêt à utiliser

## 🎯 Vérification

Une fois les 3 index créés et activés :
1. Rafraîchissez votre application (F5)
2. Les erreurs dans la console devraient disparaître
3. Vos données devraient s'afficher correctement

## ❓ Pourquoi cette erreur ?

Firestore exige des **index composites** quand vous :
- Filtrez par un champ (`where('userId', '==', ...)`)
- ET triez par un autre champ (`orderBy('name')`)

C'est pour optimiser les performances de vos requêtes ! 🚀

## 🆘 Toujours bloqué ?

1. Vérifiez que vous êtes connecté au bon projet Firebase
2. Vérifiez que les index sont bien en statut **"Enabled"**
3. Videz le cache du navigateur (Ctrl+Shift+Delete)
4. Essayez en navigation privée

---

**Note** : Cette étape est nécessaire une seule fois par projet Firebase. Une fois les index créés, ils fonctionneront pour toujours ! ✨
