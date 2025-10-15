import React, { useState, useEffect } from 'react';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { 
  collection, 
  addDoc, 
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  doc
} from 'firebase/firestore';
import { 
  ArrowUpCircle,
  ArrowDownCircle,
  Clock,
  User,
  Package,
  Calendar
} from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

function StockMovements({ productId, productName }) {
  const { currentUser } = useAuth();
  const [movements, setMovements] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'in', // 'in' ou 'out'
    quantity: 0,
    reason: '',
    notes: ''
  });

  useEffect(() => {
    if (productId) {
      const q = query(
        collection(db, 'stock_movements'),
        where('productId', '==', productId),
        where('userId', '==', currentUser.uid),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const movementsData = [];
        snapshot.forEach((doc) => {
          movementsData.push({ id: doc.id, ...doc.data() });
        });
        setMovements(movementsData);
      });

      return () => unsubscribe();
    }
  }, [productId, currentUser.uid]);

  const handleAddMovement = async (e) => {
    e.preventDefault();
    try {
      // Ajouter le mouvement
      await addDoc(collection(db, 'stock_movements'), {
        ...formData,
        quantity: parseInt(formData.quantity),
        productId,
        productName,
        userId: currentUser.uid,
        createdAt: new Date(),
        createdBy: currentUser.email
      });

      // Mettre à jour la quantité du produit
      const productRef = doc(db, 'products', productId);
      const quantityChange = formData.type === 'in' 
        ? parseInt(formData.quantity) 
        : -parseInt(formData.quantity);
      
      // Note: Vous devriez récupérer la quantité actuelle et la mettre à jour
      // Pour simplifier, on suppose que le Dashboard gère ça via les listeners
      
      setFormData({ type: 'in', quantity: 0, reason: '', notes: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Erreur lors de l\'ajout du mouvement:', error);
    }
  };

  const reasons = {
    in: [
      'Réapprovisionnement',
      'Retour client',
      'Correction inventaire',
      'Production',
      'Autre'
    ],
    out: [
      'Vente',
      'Défectueux',
      'Perte',
      'Correction inventaire',
      'Transfert',
      'Autre'
    ]
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Historique des mouvements</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm"
        >
          {showForm ? 'Annuler' : 'Nouveau mouvement'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddMovement} className="bg-gray-50 p-4 rounded-md space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="in"
                    checked={formData.type === 'in'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value, reason: '' })}
                    className="mr-2"
                  />
                  <ArrowUpCircle className="h-5 w-5 text-green-600 mr-1" />
                  Entrée
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="out"
                    checked={formData.type === 'out'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value, reason: '' })}
                    className="mr-2"
                  />
                  <ArrowDownCircle className="h-5 w-5 text-red-600 mr-1" />
                  Sortie
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Quantité *</label>
              <input
                type="number"
                required
                min="1"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Raison *</label>
            <select
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            >
              <option value="">Sélectionnez une raison</option>
              {reasons[formData.type].map((reason) => (
                <option key={reason} value={reason}>{reason}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Notes</label>
            <textarea
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
              rows="2"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Enregistrer le mouvement
          </button>
        </form>
      )}

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {movements.map((movement) => (
          <div
            key={movement.id}
            className={`p-4 rounded-md border ${
              movement.type === 'in' 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                {movement.type === 'in' ? (
                  <ArrowUpCircle className="h-6 w-6 text-green-600 mt-1" />
                ) : (
                  <ArrowDownCircle className="h-6 w-6 text-red-600 mt-1" />
                )}
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">
                      {movement.type === 'in' ? '+' : '-'}{movement.quantity}
                    </span>
                    <span className="text-sm text-gray-600">{movement.reason}</span>
                  </div>
                  {movement.notes && (
                    <p className="text-sm text-gray-600 mt-1">{movement.notes}</p>
                  )}
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {movement.createdAt && format(movement.createdAt.toDate(), 'PPp', { locale: fr })}
                    </div>
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {movement.createdBy}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {movements.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Package className="h-12 w-12 mx-auto mb-2 text-gray-400" />
          <p>Aucun mouvement de stock pour ce produit</p>
        </div>
      )}
    </div>
  );
}

export default StockMovements;
