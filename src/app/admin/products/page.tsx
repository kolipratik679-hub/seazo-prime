'use client';

import React, { useState } from 'react';
import { useSeazoStore, Product } from '@/store/seazoStore';
import { Search, Plus, Edit, EyeOff, Eye, AlertCircle, Trash2 } from 'lucide-react';

export default function AdminProductsPage() {
  const { products, addProduct, editProduct, toggleProductStock } = useSeazoStore();

  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Form Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Add/Edit Form fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Premium Fish');
  const [price, setPrice] = useState(300);
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [freshness, setFreshness] = useState('Caught recently');
  const [stockCount, setStockCount] = useState(10);
  const [popular, setPopular] = useState(false);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setName('');
    setCategory('Premium Fish');
    setPrice(350);
    setImage('https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80');
    setDescription('Sourced fresh and packed under strict hygiene conditions.');
    setFreshness('Daily morning catch');
    setStockCount(15);
    setPopular(false);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setCategory(p.category);
    setPrice(p.price);
    setImage(p.image);
    setDescription(p.description);
    setFreshness(p.freshness);
    setStockCount(p.stockCount);
    setPopular(p.popular);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingProduct) {
      // Edit mode
      editProduct(editingProduct.id, {
        name,
        category,
        price,
        image,
        description,
        freshness,
        stockCount,
        popular,
        inStock: stockCount > 0
      });
    } else {
      // Add mode
      addProduct({
        name,
        category,
        price,
        image,
        description,
        freshness,
        stockCount,
        popular,
        inStock: stockCount > 0,
        weights: ['250g', '500g', '1kg'],
        cutTypes: ['Whole Cleaned', 'Curry Cut']
      });
    }

    setIsFormOpen(false);
  };

  const handleToggleStock = (id: string) => {
    toggleProductStock(id);
  };

  return (
    <div className="space-y-6">
      
      {/* Search and Add Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search products by name or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-xs outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
        
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 justify-center rounded-lg bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-705 shadow-sm transition-all"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Form Modal (Add / Edit) */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl border border-slate-250 shadow-2xl p-6 w-full max-w-lg dark:bg-slate-900 dark:border-slate-800 overflow-y-auto max-h-[90vh]">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-4 border-b pb-2 dark:text-slate-100 dark:border-slate-800">
              {editingProduct ? 'Edit Seafood Details' : 'Add New Seafood Product'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                {/* Name */}
                <div className="col-span-2">
                  <label className="block font-bold text-slate-600 dark:text-slate-400">Product Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    placeholder="e.g. Surmai Steaks (Medium)"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-400">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <option value="Premium Fish">Premium Fish</option>
                    <option value="Jumbo Prawns">Jumbo Prawns</option>
                    <option value="Crabs & Lobsters">Crabs & Lobsters</option>
                    <option value="Shellfish">Shellfish</option>
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-400">Price (₹ per 500g)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    min={1}
                  />
                </div>

                {/* Image URL */}
                <div className="col-span-2">
                  <label className="block font-bold text-slate-600 dark:text-slate-400">Image URL</label>
                  <input
                    type="text"
                    required
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>

                {/* Freshness details */}
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-400">Freshness Tagline</label>
                  <input
                    type="text"
                    value={freshness}
                    onChange={(e) => setFreshness(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    placeholder="Caught 4 hours ago"
                  />
                </div>

                {/* Stock Count */}
                <div>
                  <label className="block font-bold text-slate-600 dark:text-slate-400">Initial Stock (units)</label>
                  <input
                    type="number"
                    required
                    value={stockCount}
                    onChange={(e) => setStockCount(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    min={0}
                  />
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block font-bold text-slate-600 dark:text-slate-400">Product Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    placeholder="Full product descriptions..."
                  />
                </div>

                {/* Popular checkbox */}
                <div className="col-span-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={popular}
                    onChange={(e) => setPopular(e.target.checked)}
                    id="popular-chk"
                    className="h-4 w-4 text-teal-650 rounded border-slate-200"
                  />
                  <label htmlFor="popular-chk" className="font-bold text-slate-600 dark:text-slate-400">
                    Mark as Popular (Best Seller Badge)
                  </label>
                </div>
              </div>

              {/* Form buttons */}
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
                  className="rounded-lg bg-teal-600 text-white px-5 py-2 font-bold hover:bg-teal-550"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products list table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800/50 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Product details</th>
                <th className="py-4 px-3">Category</th>
                <th className="py-4 px-3">Price</th>
                <th className="py-4 px-3 text-center">Stock</th>
                <th className="py-4 px-3 text-center">Status</th>
                <th className="py-4 px-3 text-center">Badges</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  
                  {/* Name & image */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover bg-slate-100" />
                      <div>
                        <span className="font-extrabold text-slate-800 dark:text-slate-200 block truncate max-w-[180px]">{p.name}</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5 font-semibold">{p.freshness}</span>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-4 px-3 font-semibold text-slate-500">{p.category}</td>

                  {/* Price */}
                  <td className="py-4 px-3 font-black text-slate-800 dark:text-slate-200">₹{p.price}</td>

                  {/* Stock count */}
                  <td className="py-4 px-3 text-center font-bold">
                    <span className={p.stockCount <= 5 ? 'text-amber-500' : 'text-slate-650 dark:text-slate-300'}>
                      {p.stockCount} Units
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-4 px-3 text-center">
                    <button
                      onClick={() => handleToggleStock(p.id)}
                      className={`rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider border ${
                        p.inStock 
                          ? 'bg-teal-50 border-teal-200 text-teal-800 dark:bg-teal-950/40 dark:text-teal-400'
                          : 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400'
                      }`}
                      title="Toggle Stock status"
                    >
                      {p.inStock ? 'In Stock' : 'Out of stock'}
                    </button>
                  </td>

                  {/* Popular badge status */}
                  <td className="py-4 px-3 text-center">
                    {p.popular && (
                      <span className="rounded bg-amber-500 text-white font-extrabold px-1.5 py-0.5 text-[9px] uppercase tracking-wide">
                        Popular
                      </span>
                    )}
                  </td>

                  {/* Edit Actions */}
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="inline-flex items-center gap-1 rounded bg-slate-50 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:hover:bg-teal-950 px-2.5 py-1.5 font-bold transition-all text-slate-600 dark:text-slate-300 dark:hover:text-teal-400"
                    >
                      <Edit className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
