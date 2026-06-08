'use client';

import React, { useState } from 'react';
import { useSeazoStore, CutType } from '@/store/seazoStore';
import { Plus, Edit, Trash2, Scissors, Image as ImageIcon } from 'lucide-react';

export default function AdminCutTypesPage() {
  const { cutTypes, addCutType, editCutType, deleteCutType, categories } = useSeazoStore();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCut, setEditingCut] = useState<CutType | null>(null);

  const [name, setName] = useState('');
  const [extraCharge, setExtraCharge] = useState(0);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleOpenAdd = () => {
    setEditingCut(null);
    setName('');
    setExtraCharge(0);
    setSelectedCategories([]);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (c: CutType) => {
    setEditingCut(c);
    setName(c.name);
    setExtraCharge(c.extraCharge);
    setSelectedCategories(c.categories);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingCut) {
      editCutType(editingCut.id, { name, extraCharge, categories: selectedCategories });
    } else {
      addCutType({ name, image: '/cuts/default.jpg', extraCharge, categories: selectedCategories, products: [] });
    }

    setIsFormOpen(false);
  };

  const handleCategoryToggle = (catId: string) => {
    if (selectedCategories.includes(catId)) {
      setSelectedCategories(selectedCategories.filter((id) => id !== catId));
    } else {
      setSelectedCategories([...selectedCategories, catId]);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
          <Scissors className="h-4 w-4 text-teal-600" />
          Configure {cutTypes.length} Seafood Cut Types
        </span>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Add Custom Cut</span>
        </button>
      </div>

      {/* Cut types list cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cutTypes.map((cut) => (
          <div
            key={cut.id}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between border-b pb-2 dark:border-slate-800">
                <span className="font-extrabold text-sm text-slate-800 dark:text-slate-200">{cut.name}</span>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                  cut.extraCharge > 0 
                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400' 
                    : 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400'
                }`}>
                  {cut.extraCharge > 0 ? `+ ₹${cut.extraCharge}` : 'Free Cut'}
                </span>
              </div>

              {/* Image upload placeholder view */}
              <div className="mt-3 aspect-[3/1] bg-slate-100 dark:bg-slate-850 rounded-lg flex flex-col items-center justify-center text-slate-400 text-center border border-dashed border-slate-250 dark:border-slate-700">
                <ImageIcon className="h-5 w-5 mb-1 text-slate-400" />
                <span className="text-[9px] uppercase tracking-wider">Default Image Active</span>
              </div>

              {/* Category mapping summary */}
              <div className="mt-4">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Applies to:</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {cut.categories.length > 0 ? (
                    cut.categories.map((catId) => {
                      const catName = categories.find((c) => c.id === catId)?.name || catId;
                      return (
                        <span key={catId} className="rounded bg-slate-100 text-slate-600 px-2 py-0.5 text-[9px] dark:bg-slate-800 dark:text-slate-400">
                          {catName}
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-[10px] text-slate-400 italic">All Seafood products</span>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-55 pt-3 dark:border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(cut)}
                className="flex items-center gap-1 rounded bg-slate-50 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 dark:border-slate-850 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 dark:hover:text-teal-400"
              >
                <Edit className="h-3 w-3" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => deleteCutType(cut.id)}
                className="flex items-center gap-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/30 px-2.5 py-1.5 text-xs font-semibold"
              >
                <Trash2 className="h-3 w-3" />
                <span>Delete</span>
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl border border-slate-250 shadow-2xl p-6 w-full max-w-md dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 border-b pb-2 dark:text-slate-100 dark:border-slate-800">
              {editingCut ? 'Modify Cut Type' : 'Configure Custom Cut'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Cut Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  placeholder="e.g. Boneless Butterflied"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Extra Charge (₹)</label>
                <input
                  type="number"
                  required
                  value={extraCharge}
                  onChange={(e) => setExtraCharge(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  min={0}
                />
              </div>

              {/* Upload image placeholder trigger */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Cut Cutout Image Reference</label>
                <div className="mt-1.5 flex items-center gap-3 border border-dashed border-slate-200 dark:border-slate-700 p-3 rounded-lg bg-slate-50 dark:bg-slate-850">
                  <div className="p-2 rounded bg-slate-200 dark:bg-slate-800 text-slate-500">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 block">Click to select files</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">PNG, JPG up to 2MB</span>
                  </div>
                </div>
              </div>

              {/* Category mapping checklist */}
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400 mb-2">Category Mapping</label>
                <div className="space-y-2 max-h-[120px] overflow-y-auto pr-1">
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat.id)}
                        onChange={() => handleCategoryToggle(cat.id)}
                        className="rounded text-teal-600 border-slate-250"
                      />
                      <span>{cat.name}</span>
                    </label>
                  ))}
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
                  Save Cut Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
