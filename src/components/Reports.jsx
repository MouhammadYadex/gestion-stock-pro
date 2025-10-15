import React, { useState } from 'react';
import { 
  FileText, 
  Download,
  Calendar,
  BarChart3,
  TrendingUp,
  Package
} from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

function Reports({ products, categories }) {
  const [reportType, setReportType] = useState('stock');

  // Générer un rapport de stock
  const generateStockReport = () => {
    const csvContent = [
      ['Nom du produit', 'Catégorie', 'Quantité', 'Quantité Min', 'Prix', 'Valeur totale', 'Statut'].join(';'),
      ...products.map(product => [
        product.name,
        product.category || 'Non classé',
        product.quantity,
        product.minQuantity,
        product.price?.toFixed(2) || '0',
        ((product.quantity || 0) * (product.price || 0)).toFixed(2),
        product.quantity <= product.minQuantity ? 'Stock faible' : 'OK'
      ].join(';'))
    ].join('\n');

    downloadCSV(csvContent, `rapport-stock-${format(new Date(), 'yyyy-MM-dd')}.csv`);
  };

  // Générer un rapport de valeur
  const generateValueReport = () => {
    const totalValue = products.reduce((sum, p) => sum + (p.quantity * p.price), 0);
    const byCategory = {};
    
    products.forEach(product => {
      const cat = product.category || 'Non classé';
      if (!byCategory[cat]) {
        byCategory[cat] = { count: 0, value: 0, quantity: 0 };
      }
      byCategory[cat].count++;
      byCategory[cat].value += product.quantity * product.price;
      byCategory[cat].quantity += product.quantity;
    });

    const csvContent = [
      ['Catégorie', 'Nombre de produits', 'Quantité totale', 'Valeur totale', '% de la valeur'].join(';'),
      ...Object.entries(byCategory).map(([cat, data]) => [
        cat,
        data.count,
        data.quantity,
        data.value.toFixed(2),
        ((data.value / totalValue) * 100).toFixed(2) + '%'
      ].join(';')),
      [],
      ['TOTAL', products.length, products.reduce((sum, p) => sum + p.quantity, 0), totalValue.toFixed(2), '100%'].join(';')
    ].join('\n');

    downloadCSV(csvContent, `rapport-valeur-${format(new Date(), 'yyyy-MM-dd')}.csv`);
  };

  // Générer un rapport d'alerte
  const generateAlertReport = () => {
    const lowStockProducts = products.filter(p => p.quantity <= p.minQuantity);
    const outOfStockProducts = products.filter(p => p.quantity === 0);

    const csvContent = [
      ['Nom du produit', 'Catégorie', 'Quantité actuelle', 'Quantité minimale', 'Statut', 'Action recommandée'].join(';'),
      ...lowStockProducts.map(product => [
        product.name,
        product.category || 'Non classé',
        product.quantity,
        product.minQuantity,
        product.quantity === 0 ? 'Rupture' : 'Stock faible',
        product.quantity === 0 ? 'Commander immédiatement' : 'Réapprovisionner'
      ].join(';'))
    ].join('\n');

    downloadCSV(csvContent, `rapport-alertes-${format(new Date(), 'yyyy-MM-dd')}.csv`);
  };

  const downloadCSV = (content, filename) => {
    const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Statistiques
  const stats = {
    totalProducts: products.length,
    totalValue: products.reduce((sum, p) => sum + (p.quantity * p.price), 0),
    lowStock: products.filter(p => p.quantity <= p.minQuantity).length,
    outOfStock: products.filter(p => p.quantity === 0).length,
    totalQuantity: products.reduce((sum, p) => sum + p.quantity, 0),
    averageValue: products.length > 0 
      ? products.reduce((sum, p) => sum + (p.quantity * p.price), 0) / products.length 
      : 0
  };

  return (
    <div className="space-y-6">
      {/* Statistiques générales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Valeur totale du stock</p>
              <p className="text-3xl font-bold text-blue-900 mt-2">
                {stats.totalValue.toFixed(2)}€
              </p>
            </div>
            <TrendingUp className="h-12 w-12 text-blue-500 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600">Total d'articles</p>
              <p className="text-3xl font-bold text-green-900 mt-2">
                {stats.totalQuantity}
              </p>
            </div>
            <Package className="h-12 w-12 text-green-500 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-600">Valeur moyenne</p>
              <p className="text-3xl font-bold text-purple-900 mt-2">
                {stats.averageValue.toFixed(2)}€
              </p>
            </div>
            <BarChart3 className="h-12 w-12 text-purple-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Options d'export */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <FileText className="h-5 w-5 mr-2" />
          Exporter des rapports
        </h3>

        <div className="space-y-4">
          <button
            onClick={generateStockReport}
            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition"
          >
            <div className="flex items-center">
              <Package className="h-8 w-8 text-indigo-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Rapport de stock complet</p>
                <p className="text-sm text-gray-500">Tous les produits avec détails</p>
              </div>
            </div>
            <Download className="h-5 w-5 text-gray-400" />
          </button>

          <button
            onClick={generateValueReport}
            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition"
          >
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Rapport de valeur par catégorie</p>
                <p className="text-sm text-gray-500">Analyse financière détaillée</p>
              </div>
            </div>
            <Download className="h-5 w-5 text-gray-400" />
          </button>

          <button
            onClick={generateAlertReport}
            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition"
          >
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-red-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Rapport d'alertes stock</p>
                <p className="text-sm text-gray-500">
                  {stats.lowStock} produits en stock faible
                </p>
              </div>
            </div>
            <Download className="h-5 w-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Aperçu des catégories */}
      {categories && categories.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Répartition par catégorie
          </h3>
          <div className="space-y-3">
            {Object.entries(
              products.reduce((acc, product) => {
                const cat = product.category || 'Non classé';
                if (!acc[cat]) acc[cat] = { count: 0, value: 0 };
                acc[cat].count++;
                acc[cat].value += product.quantity * product.price;
                return acc;
              }, {})
            ).map(([category, data]) => (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-indigo-600 mr-3"></div>
                  <span className="text-sm font-medium text-gray-700">{category}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{data.value.toFixed(2)}€</p>
                  <p className="text-xs text-gray-500">{data.count} produits</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;
