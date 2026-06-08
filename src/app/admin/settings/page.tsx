'use client';

import React, { useState } from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { Settings, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useSeazoStore();

  // Settings Forms State
  const [minOrderValue, setMinOrderValue] = useState(settings.minOrderValue);
  const [deliveryChargeDefault, setDeliveryChargeDefault] = useState(settings.deliveryChargeDefault);
  const [contactPhone, setContactPhone] = useState(settings.contactPhone);
  const [contactEmail, setContactEmail] = useState(settings.contactEmail);
  const [storeTimings, setStoreTimings] = useState(settings.storeTimings);
  const [isOpen, setIsOpen] = useState(settings.isOpen);

  const [toastVisible, setToastVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    updateSettings({
      minOrderValue,
      deliveryChargeDefault,
      contactPhone,
      contactEmail,
      storeTimings,
      isOpen
    });

    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2">
          <Settings className="h-4 w-4 text-teal-650" />
          Business & Store Operations Settings
        </h3>
        <p className="text-xs text-slate-450">
          Configure default thresholds, checkout boundaries, support contacts, and store open statuses. Changes take effect reactively across client platforms.
        </p>
      </div>

      <div className="max-w-2xl bg-white p-6 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <form onSubmit={handleSubmit} className="space-y-6 text-xs">
          
          {/* Grid layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Store status switch */}
            <div className="sm:col-span-2 p-4 rounded-xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/40 flex items-center justify-between">
              <div>
                <span className="font-extrabold text-teal-900 dark:text-teal-400 block text-xs">Store Open for Orders</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">Toggle to instantly shut down client-side checkouts</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  isOpen ? 'bg-teal-600' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    isOpen ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Min order value */}
            <div>
              <label className="block font-bold text-slate-600 dark:text-slate-400">Minimum Order Basket Value (₹)</label>
              <input
                type="number"
                value={minOrderValue}
                onChange={(e) => setMinOrderValue(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 font-bold"
                min={0}
              />
            </div>

            {/* Default shipping charge */}
            <div>
              <label className="block font-bold text-slate-600 dark:text-slate-400">Default Shipping Charge (₹)</label>
              <input
                type="number"
                value={deliveryChargeDefault}
                onChange={(e) => setDeliveryChargeDefault(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 font-bold"
                min={0}
              />
            </div>

            {/* Support phone */}
            <div>
              <label className="block font-bold text-slate-600 dark:text-slate-400">Support Hotline Phone</label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            {/* Support email */}
            <div>
              <label className="block font-bold text-slate-600 dark:text-slate-400">Support Help Email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            {/* Timings */}
            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-600 dark:text-slate-400">Store Hours Timings</label>
              <input
                type="text"
                value={storeTimings}
                onChange={(e) => setStoreTimings(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                placeholder="e.g. 7:00 AM - 9:00 PM (Daily)"
              />
            </div>

          </div>

          {/* Toast details */}
          {toastVisible && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 p-2.5 rounded-lg border border-teal-100 dark:border-teal-900/30 animate-pulse">
              <CheckCircle2 className="h-4 w-4" />
              <span>Operations settings saved successfully and synced with client portals.</span>
            </div>
          )}

          {/* Submit */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-805 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 font-bold shadow-sm transition-all"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
