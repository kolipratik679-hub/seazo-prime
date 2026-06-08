'use client';

import React, { useState } from 'react';
import { useSeazoStore, InventoryBatch } from '@/store/seazoStore';
import { Warehouse, Plus, Search, Calendar, ChevronRight, AlertTriangle, ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function AdminInventoryPage() {
  const { inventoryBatches, products, addInventoryBatch } = useSeazoStore();

  // Search/Filter State
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [batchNumber, setBatchNumber] = useState('');
  const [quantityAdded, setQuantityAdded] = useState(20);
  const [receivedDate, setReceivedDate] = useState(new Date().toISOString().split('T')[0]);
  const [expiryDate, setExpiryDate] = useState('');

  // Auto generate expiry date (2 days from today is standard for fresh chilled fish)
  React.useEffect(() => {
    const today = new Date();
    today.setDate(today.getDate() + 2);
    setExpiryDate(today.toISOString().split('T')[0]);
  }, [receivedDate]);

  // Generate a random batch code
  const handleOpenAdd = () => {
    const prod = products.find((p) => p.id === selectedProductId) || products[0];
    const prefix = prod ? prod.name.substring(0, 3).toUpperCase() : 'BCH';
    const dateCode = new Date().toISOString().split('T')[0].replace(/-/g, '').substring(4);
    const suffix = Math.floor(100 + Math.random() * 900).toString();
    
    setBatchNumber(`B-${prefix}-${dateCode}-${suffix}`);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductId || !batchNumber) return;

    const prod = products.find((p) => p.id === selectedProductId);
    if (!prod) return;

    addInventoryBatch({
      productId: selectedProductId,
      productName: prod.name,
      batchNumber,
      quantityAdded,
      receivedDate,
      expiryDate
    });

    setIsFormOpen(false);
  };

  const filteredBatches = inventoryBatches.filter((b) =>
    b.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.batchNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Totals
  const totalStockCount = products.reduce((sum, p) => sum + p.stockCount, 0);
  const outOfStockCount = products.filter((p) => p.stockCount === 0).length;

  return (
    <div className="space-y-6">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Total Stocked */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Pieces Stocked</span>
            <strong className="text-2xl font-black text-slate-800 dark:text-slate-100">{totalStockCount} Units</strong>
            <span className="text-[9px] text-slate-400 block mt-1">Across all seafood catalogs</span>
          </div>
          <div className="rounded-full bg-teal-50 p-3 text-teal-650 dark:bg-teal-950/40 dark:text-teal-400">
            <Warehouse className="h-6 w-6" />
          </div>
        </div>

        {/* Out Of Stock items */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Out of Stock Catalog</span>
            <strong className="text-2xl font-black text-rose-600 dark:text-rose-455">{outOfStockCount} Products</strong>
            <span className="text-[9px] text-rose-500 font-bold block mt-1">Needs urgent batch refill</span>
          </div>
          <div className="rounded-full bg-rose-50 p-3 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>

        {/* Batches count */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Monitored Batches</span>
            <strong className="text-2xl font-black text-slate-800 dark:text-slate-100">{inventoryBatches.length} Batches</strong>
            <span className="text-[9px] text-slate-450 block mt-1">Freshness tracked by expiry dates</span>
          </div>
          <div className="rounded-full bg-blue-50 p-3 text-blue-500 dark:bg-blue-950/40 dark:text-blue-400">
            <Calendar className="h-6 w-6" />
          </div>
        </div>

      </div>

      {/* Action Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search batches by product or batch code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 justify-center rounded-lg bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700 shadow-sm transition-all"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Refill Supply Batch</span>
        </button>
      </div>

      {/* Batch list Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-50 dark:border-slate-800">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider">Active Supply Batches</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800/50 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Batch Number</th>
                <th className="py-4 px-3">Seafood Item</th>
                <th className="py-4 px-3 text-center">Initial Stock</th>
                <th className="py-4 px-3 text-center">Current Stock</th>
                <th className="py-4 px-3">Arrival Date</th>
                <th className="py-4 px-3">Expiry Date</th>
                <th className="py-4 px-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredBatches.map((batch) => {
                const isExpired = new Date(batch.expiryDate) < new Date();
                return (
                  <tr key={batch.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-slate-900 dark:text-slate-100">
                      {batch.batchNumber}
                    </td>
                    <td className="py-4 px-3 font-bold text-slate-850 dark:text-slate-200">
                      {batch.productName}
                    </td>
                    <td className="py-4 px-3 text-center font-semibold text-slate-500">
                      {batch.quantityAdded} units
                    </td>
                    <td className="py-4 px-3 text-center font-extrabold text-slate-800 dark:text-slate-200">
                      {batch.currentStock} units
                    </td>
                    <td className="py-4 px-3 text-slate-500">{batch.receivedDate}</td>
                    <td className="py-4 px-3 text-slate-500 font-semibold">{batch.expiryDate}</td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider border ${
                        isExpired
                          ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:text-rose-455'
                          : batch.currentStock === 0
                          ? 'bg-slate-50 border-slate-250 text-slate-500'
                          : 'bg-teal-50 border-teal-200 text-teal-800 dark:bg-teal-950/40 dark:text-teal-400'
                      }`}>
                        {isExpired ? 'Expired' : batch.currentStock === 0 ? 'Depleted' : 'Fresh'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Batch check-in Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl border border-slate-250 shadow-2xl p-6 w-full max-w-md dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 border-b pb-2 dark:text-slate-100 dark:border-slate-800">
              Supply Entry / Batch Check-In
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Product selector */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Select Seafood Item</label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 text-slate-850 dark:text-slate-350"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (In stock: {p.stockCount})</option>
                  ))}
                </select>
              </div>

              {/* Batch Number */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Batch Code Reference</label>
                <input
                  type="text"
                  required
                  value={batchNumber}
                  onChange={(e) => setBatchNumber(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 font-mono font-bold"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Quantity Added (Units)</label>
                <input
                  type="number"
                  required
                  value={quantityAdded}
                  onChange={(e) => setQuantityAdded(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  min={1}
                />
              </div>

              {/* Received & Expiry Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-650 dark:text-slate-400">Arrival Date</label>
                  <input
                    type="date"
                    required
                    value={receivedDate}
                    onChange={(e) => setReceivedDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 text-slate-750 dark:text-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-650 dark:text-slate-400">Expiry Date</label>
                  <input
                    type="date"
                    required
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 text-slate-750 dark:text-slate-300"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-50 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-teal-600 text-white px-5 py-2 font-bold hover:bg-teal-700"
                >
                  Check In Supply
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
