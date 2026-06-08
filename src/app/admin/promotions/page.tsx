'use client';

import React, { useState } from 'react';
import { useSeazoStore, Promotion } from '@/store/seazoStore';
import { Plus, Tag, ToggleLeft, ToggleRight, Ticket, Calendar } from 'lucide-react';

export default function AdminPromotionsPage() {
  const { promotions, addPromotion, togglePromotion } = useSeazoStore();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<Promotion['type']>('Discount');
  const [value, setValue] = useState(100);
  const [minOrderValue, setMinOrderValue] = useState(1000);

  const handleOpenAdd = () => {
    setCode('');
    setDescription('');
    setType('Discount');
    setValue(100);
    setMinOrderValue(1000);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !description.trim()) return;

    addPromotion({
      code: code.toUpperCase(),
      description,
      type,
      value,
      minOrderValue,
      isActive: true
    });

    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header info */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
          <Tag className="h-4 w-4 text-teal-600" />
          Active Promotions & Coupon Ledger
        </span>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Create Promotion</span>
        </button>
      </div>

      {/* Promotions List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between border-b pb-2 dark:border-slate-850">
                <span className="font-extrabold text-sm text-teal-600 dark:text-teal-400 font-mono tracking-wider">
                  {promo.code}
                </span>
                
                {/* Active Toggle */}
                <button
                  onClick={() => togglePromotion(promo.id)}
                  className="text-slate-500 hover:text-slate-700 dark:text-slate-400"
                  title="Toggle Promo Activity"
                >
                  {promo.isActive ? (
                    <ToggleRight className="h-6 w-6 text-teal-650 stroke-[2.5]" />
                  ) : (
                    <ToggleLeft className="h-6 w-6 text-slate-300 stroke-[2.5]" />
                  )}
                </button>
              </div>

              <p className="mt-3 text-xs text-slate-700 dark:text-slate-350 leading-relaxed font-bold">
                {promo.description}
              </p>

              {/* Promo Parameters details */}
              <div className="mt-4 space-y-1.5 text-[10px] text-slate-500">
                <div className="flex justify-between">
                  <span>Promo Class:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{promo.type}</span>
                </div>
                <div className="flex justify-between">
                  <span>Benefit Value:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {promo.type === 'Discount' 
                      ? `₹${promo.value} Flat Off` 
                      : promo.type === 'Festival Offer' 
                      ? `${promo.value}% Percentage Off` 
                      : 'Free Shipping'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Min Invoice Requirement:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">₹{promo.minOrderValue}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-55 pt-3 dark:border-slate-800 text-center">
              <span className={`inline-block rounded-full px-3 py-0.5 text-[9px] font-black uppercase tracking-wider ${
                promo.isActive 
                  ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400' 
                  : 'bg-slate-50 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
              }`}>
                {promo.isActive ? 'Active Voucher' : 'Suspended'}
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* Add Promotion Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl border border-slate-250 shadow-2xl p-6 w-full max-w-md dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 border-b pb-2 dark:text-slate-100 dark:border-slate-800">
              Create New Promotion Voucher
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Code */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Coupon Code (Uppercase)</label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 font-mono tracking-wider font-bold"
                  placeholder="e.g. MONSOON20"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Description</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  placeholder="e.g. Get 20% off on all Freshwater products"
                />
              </div>

              {/* Type selector */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Benefit Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as Promotion['type'])}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 text-slate-750 dark:text-slate-300"
                >
                  <option value="Discount">Flat Discount (₹ Off)</option>
                  <option value="Festival Offer">Percentage Discount (% Off)</option>
                  <option value="Free Delivery">Free Shipping (₹0 Delivery Charge)</option>
                </select>
              </div>

              {/* Value and Min order */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-650 dark:text-slate-400">Discount Value</label>
                  <input
                    type="number"
                    required
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    min={0}
                    disabled={type === 'Free Delivery'}
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-650 dark:text-slate-400">Min Order Requirement (₹)</label>
                  <input
                    type="number"
                    required
                    value={minOrderValue}
                    onChange={(e) => setMinOrderValue(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                    min={1}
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
                  Create Coupon
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
