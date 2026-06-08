'use client';

import React, { useState } from 'react';
import { useSeazoStore } from '@/store/seazoStore';
import { MapPin, Edit2, Check, X, Truck } from 'lucide-react';

export default function AdminDeliveryZonesPage() {
  const { deliveryZones, updateZoneCharge } = useSeazoStore();

  // Inline editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCharge, setEditCharge] = useState(0);

  const handleStartEdit = (id: string, currentCharge: number) => {
    setEditingId(id);
    setEditCharge(currentCharge);
  };

  const handleSaveCharge = (id: string) => {
    updateZoneCharge(id, editCharge);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Info */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2">
          <Truck className="h-4 w-4 text-teal-600" />
          Delivery Zones & Charges Configuration
        </h3>
        <p className="text-xs text-slate-450 leading-relaxed max-w-2xl">
          Assign shipping rates and free delivery limits per sector in Navi Mumbai (Ulwe). The client checkout page automatically updates rates based on the customer's selected sector.
        </p>
      </div>

      {/* Zones list grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {deliveryZones.map((zone) => {
          const isEditing = editingId === zone.id;
          return (
            <div
              key={zone.id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 space-y-4"
            >
              <div className="flex items-center gap-2 border-b pb-2 dark:border-slate-800">
                <MapPin className="h-4.5 w-4.5 text-rose-500" />
                <span className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{zone.name}</span>
              </div>

              {/* Delivery Charge Detail */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 dark:text-slate-400">Delivery Charge:</span>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <span className="font-bold">₹</span>
                    <input
                      type="number"
                      value={editCharge}
                      onChange={(e) => setEditCharge(Number(e.target.value))}
                      className="w-16 rounded border border-slate-200 px-1.5 py-0.5 text-center font-bold outline-none focus:border-teal-500 dark:bg-slate-800 dark:border-slate-700"
                      min={0}
                    />
                  </div>
                ) : (
                  <strong className="text-slate-800 dark:text-slate-200 text-sm font-black">₹{zone.charge}</strong>
                )}
              </div>

              {/* Free Threshold Detail */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 dark:text-slate-400">Free Delivery Threshold:</span>
                <strong className="text-slate-800 dark:text-slate-200">Above ₹{zone.minOrderForFreeDelivery}</strong>
              </div>

              {/* Edit actions */}
              <div className="border-t border-slate-55 pt-3 dark:border-slate-800 flex justify-end">
                {isEditing ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="rounded bg-slate-50 p-1 text-slate-400 hover:text-slate-600 dark:bg-slate-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleSaveCharge(zone.id)}
                      className="rounded bg-teal-50 text-teal-800 px-2 py-1 text-[10px] font-black flex items-center gap-0.5 dark:bg-teal-950/40 dark:text-teal-400"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Save</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleStartEdit(zone.id, zone.charge)}
                    className="flex items-center gap-1 rounded bg-slate-50 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 dark:border-slate-850 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 dark:hover:text-teal-400"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    <span>Change Charge</span>
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
