import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../config/firebase';
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  updateDoc,
  query,
  where,
  orderBy 
} from 'firebase/firestore';
import { 
  Package, 
  Plus, 
  Minus, 
  Edit2, 
  Trash2, 
  LogOut, 
  Search,
  AlertTriangle,
  TrendingUp,
  ShoppingCart,
  BarChart3,
  Settings,
  FileText,
  Layers,
  Truck,
  History
} from 'lucide-react';

import CategoryManager from './CategoryManager';
import SupplierManager from './SupplierManager';
import StockMovements from './StockMovements';
import Reports from './Reports';

function Dashboard() {
  const { currentUser, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products'); // 'products', 'reports', 'settings'
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [showSupplierManager, setShowSupplierManager] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // États pour le formulaire
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: 0,
    minQuantity: 10,
    price: 0,
    category: '',
    supplier: '',
    sku: '',
    barcode: ''
  });

  useEffect(() => {
    // Écouter les produits
    const q = query(
      collection(db, 'products'),
      where('userId', '==', currentUser.uid),
      orderBy('name')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productsData = [];
      snapshot.forEach((doc) => {
        productsData.push({ id: doc.id, ...doc.data() });
      });
      setProducts(productsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser.uid]);

  useEffect(() => {
    // Écouter les catégories
    const q = query(
      collection(db, 'categories'),
      where('userId', '==', currentUser.uid),
      orderBy('name')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const categoriesData = [];
      snapshot.forEach((doc) => {
        categoriesData.push({ id: doc.id, ...doc.data() });
      });
      setCategories(categoriesData);
    });

    return () => unsubscribe();
  }, [currentUser.uid]);

  useEffect(() => {
    // Écouter les fournisseurs
    const q = query(
      collection(db, 'suppliers'),
      where('userId', '==', currentUser.uid),
      orderBy('name')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const suppliersData = [];
      snapshot.forEach((doc) => {
        suppliersData.push({ id: doc.id, ...doc.data() });
      });
      setSuppliers(suppliersData);
    });

    return () => unsubscribe();
  }, [currentUser.uid]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'products'), {
        ...formData,
        quantity: parseInt(formData.quantity),
        minQuantity: parseInt(formData.minQuantity),
        price: parseFloat(formData.price),
        createdAt: new Date(),
        userId: currentUser.uid
      });
      setFormData({ 
        name: '', description: '', quantity: 0, minQuantity: 10, 
        price: 0, category: '', supplier: '', sku: '', barcode: '' 
      });
      setShowAddForm(false);
    } catch (error) {
      console.error('Erreur lors de l\'ajout du produit:', error);
    }
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      await updateDoc(doc(db, 'products', editingProduct.id), {
        ...formData,
        quantity: parseInt(formData.quantity),
        minQuantity: parseInt(formData.minQuantity),
        price: parseFloat(formData.price)
      });
      setEditingProduct(null);
      setFormData({ 
        name: '', description: '', quantity: 0, minQuantity: 10, 
        price: 0, category: '', supplier: '', sku: '', barcode: '' 
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await deleteDoc(doc(db, 'products', productId));
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 0) return;
    try {
      await updateDoc(doc(db, 'products', productId), {
        quantity: newQuantity
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la quantité:', error);
    }
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      quantity: product.quantity,
      minQuantity: product.minQuantity || 10,
      price: product.price || 0,
      category: product.category || '',
      supplier: product.supplier || '',
      sku: product.sku || '',
      barcode: product.barcode || ''
    });
    setShowAddForm(true);
  };

  const closeForm = () => {
    setShowAddForm(false);
    setEditingProduct(null);
    setFormData({ 
      name: '', description: '', quantity: 0, minQuantity: 10, 
      price: 0, category: '', supplier: '', sku: '', barcode: '' 
    });
  };

  // Filtrer les produits
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.category && product.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (product.sku && product.sku.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Statistiques
  const lowStockProducts = products.filter(product => product.quantity <= product.minQuantity);
  const totalValue = products.reduce((sum, product) => sum + (product.quantity * product.price), 0);
  const outOfStock = products.filter(product => product.quantity === 0).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-indigo-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Gestion de Stock Pro</h1>
                <p className="text-sm text-gray-500">{currentUser.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition"
            >
              <LogOut className="h-4 w-4 mr-1" />
              Déconnexion
            </button>
          </div>

          {/* Navigation */}
          <div className="flex space-x-1 border-t pt-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center px-4 py-2 rounded-t-md transition ${
                activeTab === 'products'
                  ? 'bg-gray-100 text-indigo-600 font-medium'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Package className="h-4 w-4 mr-2" />
              Produits
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex items-center px-4 py-2 rounded-t-md transition ${
                activeTab === 'reports'
                  ? 'bg-gray-100 text-indigo-600 font-medium'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Rapports
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center px-4 py-2 rounded-t-md transition ${
                activeTab === 'settings'
                  ? 'bg-gray-100 text-indigo-600 font-medium'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Settings className="h-4 w-4 mr-2" />
              Paramètres
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'products' && (
          <>
            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                <div className="flex items-center">
                  <Package className="h-8 w-8 text-blue-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Produits</p>
                    <p className="text-2xl font-bold text-gray-900">{products.length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
                <div className="flex items-center">
                  <AlertTriangle className="h-8 w-8 text-red-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Stock Faible</p>
                    <p className="text-2xl font-bold text-gray-900">{lowStockProducts.length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-green-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Valeur Totale</p>
                    <p className="text-2xl font-bold text-gray-900">{totalValue.toFixed(2)}€</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-indigo-500">
                <div className="flex items-center">
                  <ShoppingCart className="h-8 w-8 text-indigo-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Articles Total</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {products.reduce((sum, product) => sum + product.quantity, 0)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Alertes */}
            {lowStockProducts.length > 0 && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
                <div className="flex">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">
                      ⚠️ Attention : {lowStockProducts.length} produit(s) en stock faible
                    </h3>
                    <div className="mt-2 text-sm text-red-700">
                      <ul className="list-disc list-inside space-y-1">
                        {lowStockProducts.slice(0, 5).map(product => (
                          <li key={product.id}>
                            <span className="font-medium">{product.name}</span> - Quantité: {product.quantity} 
                            (Min: {product.minQuantity})
                          </li>
                        ))}
                        {lowStockProducts.length > 5 && (
                          <li className="text-red-600">... et {lowStockProducts.length - 5} autre(s)</li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Barre d'outils */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0 gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Rechercher un produit, catégorie ou SKU..."
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowCategoryManager(true)}
                  className="flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  <Layers className="h-5 w-5 mr-2" />
                  Catégories
                </button>
                <button
                  onClick={() => setShowSupplierManager(true)}
                  className="flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  <Truck className="h-5 w-5 mr-2" />
                  Fournisseurs
                </button>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Nouveau produit
                </button>
              </div>
            </div>

            {/* Liste des produits */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Produit
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SKU
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Catégorie
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantité
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Prix
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Valeur
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredProducts.map((product) => (
                      <tr 
                        key={product.id} 
                        className={`${product.quantity <= product.minQuantity ? 'bg-red-50' : ''} hover:bg-gray-50 transition`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            {product.description && (
                              <div className="text-sm text-gray-500">{product.description}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-600">{product.sku || '-'}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                            {product.category || 'Non classé'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(product.id, product.quantity - 1)}
                              className="p-1 text-red-600 hover:text-red-800 hover:bg-red-100 rounded"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className={`text-sm font-medium px-2 ${
                              product.quantity <= product.minQuantity ? 'text-red-600' : 'text-gray-900'
                            }`}>
                              {product.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, product.quantity + 1)}
                              className="p-1 text-green-600 hover:text-green-800 hover:bg-green-100 rounded"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.price?.toFixed(2)}€
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {((product.quantity || 0) * (product.price || 0)).toFixed(2)}€
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setSelectedProduct(product)}
                              className="text-blue-600 hover:text-blue-900"
                              title="Historique"
                            >
                              <History className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openEditForm(product)}
                              className="text-indigo-600 hover:text-indigo-900"
                              title="Modifier"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Supprimer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit trouvé</h3>
                  <p className="text-gray-500">
                    {searchTerm ? 'Aucun produit ne correspond à votre recherche.' : 'Commencez par ajouter votre premier produit.'}
                  </p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'reports' && (
          <Reports products={products} categories={categories} />
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Paramètres de l'application</h3>
              
              <div className="space-y-4">
                <button
                  onClick={() => setShowCategoryManager(true)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition"
                >
                  <div className="flex items-center">
                    <Layers className="h-8 w-8 text-indigo-600 mr-3" />
                    <div className="text-left">
                      <p className="font-medium text-gray-900">Gérer les catégories</p>
                      <p className="text-sm text-gray-500">{categories.length} catégories configurées</p>
                    </div>
                  </div>
                  <Settings className="h-5 w-5 text-gray-400" />
                </button>

                <button
                  onClick={() => setShowSupplierManager(true)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition"
                >
                  <div className="flex items-center">
                    <Truck className="h-8 w-8 text-indigo-600 mr-3" />
                    <div className="text-left">
                      <p className="font-medium text-gray-900">Gérer les fournisseurs</p>
                      <p className="text-sm text-gray-500">{suppliers.length} fournisseurs enregistrés</p>
                    </div>
                  </div>
                  <Settings className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations du compte</h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Email:</span> {currentUser.email}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">ID utilisateur:</span> {currentUser.uid}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showCategoryManager && (
        <CategoryManager 
          onClose={() => setShowCategoryManager(false)}
          onCategoryAdded={() => {}}
        />
      )}

      {showSupplierManager && (
        <SupplierManager onClose={() => setShowSupplierManager(false)} />
      )}

      {selectedProduct && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                Historique - {selectedProduct.name}
              </h3>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <StockMovements 
              productId={selectedProduct.id} 
              productName={selectedProduct.name}
            />
          </div>
        </div>
      )}

      {/* Formulaire produit */}
      {showAddForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingProduct ? 'Modifier le produit' : 'Ajouter un nouveau produit'}
              </h3>
              
              <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
                    <input
                      type="text"
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">SKU</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Code-barres</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.barcode}
                      onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                    rows="2"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Catégorie</label>
                    <select
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="">Sélectionner une catégorie</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Fournisseur</label>
                    <select
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.supplier}
                      onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    >
                      <option value="">Sélectionner un fournisseur</option>
                      {suppliers.map((sup) => (
                        <option key={sup.id} value={sup.name}>{sup.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Quantité *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Quantité min *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.minQuantity}
                      onChange={(e) => setFormData({ ...formData, minQuantity: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Prix (€) *</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={closeForm}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md"
                  >
                    {editingProduct ? 'Modifier' : 'Ajouter'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
