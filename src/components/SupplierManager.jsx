import React, { useState, useEffect } from 'react';
import { db } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { 
  collection, 
  addDoc, 
  onSnapshot,
  query,
  where,
  orderBy 
} from 'firebase/firestore';
import { 
  Truck, 
  Plus,
  X,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

function SupplierManager({ onClose }) {
  const { currentUser } = useAuth();
  const [suppliers, setSuppliers] = useState([]);
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contact: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });

  useEffect(() => {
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

  const handleAddSupplier = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'suppliers'), {
        ...newSupplier,
        userId: currentUser.uid,
        createdAt: new Date()
      });
      setNewSupplier({ name: '', contact: '', email: '', phone: '', address: '', notes: '' });
    } catch (error) {
      console.error('Erreur lors de l\'ajout du fournisseur:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-3xl shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Gestion des Fournisseurs</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleAddSupplier} className="mb-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nom du fournisseur *</label>
              <input
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={newSupplier.name}
                onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Contact</label>
              <input
                type="text"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={newSupplier.contact}
                onChange={(e) => setNewSupplier({ ...newSupplier, contact: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={newSupplier.email}
                onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Téléphone</label>
              <input
                type="tel"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={newSupplier.phone}
                onChange={(e) => setNewSupplier({ ...newSupplier, phone: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Adresse</label>
            <input
              type="text"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={newSupplier.address}
              onChange={(e) => setNewSupplier({ ...newSupplier, address: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Notes</label>
            <textarea
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
              rows="2"
              value={newSupplier.notes}
              onChange={(e) => setNewSupplier({ ...newSupplier, notes: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            <Plus className="h-5 w-5 mr-2" />
            Ajouter le fournisseur
          </button>
        </form>

        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Fournisseurs existants</h4>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {suppliers.map((supplier) => (
              <div
                key={supplier.id}
                className="p-4 bg-gray-50 rounded-md border border-gray-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <Truck className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900">{supplier.name}</h5>
                      {supplier.contact && (
                        <p className="text-sm text-gray-600">{supplier.contact}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  {supplier.email && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      {supplier.email}
                    </div>
                  )}
                  {supplier.phone && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      {supplier.phone}
                    </div>
                  )}
                  {supplier.address && (
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {supplier.address}
                    </div>
                  )}
                  {supplier.notes && (
                    <p className="text-sm text-gray-500 mt-2 italic">{supplier.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          {suppliers.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Truck className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p>Aucun fournisseur pour le moment</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SupplierManager;
