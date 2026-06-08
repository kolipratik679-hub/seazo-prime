'use client';

import React, { useState } from 'react';
import { useSeazoStore, Category } from '@/store/seazoStore';
import { Plus, Edit, Trash2, FolderTree } from 'lucide-react';

export default function AdminCategoriesPage() {
  const { categories, addCategory, editCategory, deleteCategory } = useSeazoStore();

  // Modal and Form States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setName('');
    setDescription('');
    setImage('https://images.unsplash.com/photo-1559737558-2f5a35f4526b?auto=format&fit=crop&w=400&q=80');
    setIsFormOpen(true);
  };

  const handleOpenEdit = (c: Category) => {
    setEditingCategory(c);
    setName(c.name);
    setDescription(c.description);
    setImage(c.image);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingCategory) {
      editCategory(editingCategory.id, { name, description, image });
    } else {
      addCategory({ name, description, image });
    }

    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-5 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
        <span className="text-xs text-slate-450 font-bold uppercase tracking-wider flex items-center gap-1.5">
          <FolderTree className="h-4 w-4 text-teal-600" />
          Manage {categories.length} Seafood Categories
        </span>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Add New Category</span>
        </button>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden border-b dark:border-slate-800">
                <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-extrabold text-sm text-slate-850 dark:text-slate-200">{cat.name}</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{cat.description}</p>
              </div>
            </div>

            <div className="border-t border-slate-100 p-4 dark:border-slate-800 flex justify-end gap-2 bg-slate-50/50 dark:bg-slate-900/40">
              <button
                onClick={() => handleOpenEdit(cat)}
                className="flex items-center gap-1 rounded bg-slate-50 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 dark:border-slate-850 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 dark:hover:text-teal-400"
              >
                <Edit className="h-3 w-3" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => deleteCategory(cat.id)}
                className="flex items-center gap-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/30 px-2.5 py-1.5 text-xs font-semibold"
              >
                <Trash2 className="h-3 w-3" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl border border-slate-250 shadow-2xl p-6 w-full max-w-md dark:bg-slate-900 dark:border-slate-800">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-4 border-b pb-2 dark:text-slate-100 dark:border-slate-800">
              {editingCategory ? 'Edit Category' : 'Create New Category'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Category Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  placeholder="e.g. Shellfish & Bivalves"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                  placeholder="Summarize the products under this..."
                />
              </div>

              <div>
                <label className="block font-bold text-slate-650 dark:text-slate-400">Image URL</label>
                <input
                  type="text"
                  required
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                />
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
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
