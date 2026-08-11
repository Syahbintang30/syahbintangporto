import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Plus, Trash2, Edit2, Layers, Check, X } from 'lucide-react';

export const ManageTechStack = () => {
  const { techStack, addTechStack, updateTechStack, deleteTechStack } = usePortfolioData();
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: 'Frontend',
    level: 'Advanced',
    icon: 'Code2',
    color: '#6366f1'
  });

  const resetForm = () => {
    setForm({
      name: '',
      category: 'Frontend',
      level: 'Advanced',
      icon: 'Code2',
      color: '#6366f1'
    });
    setEditingId(null);
    setShowAddForm(false);
  };

  const handleEditClick = (tech) => {
    setEditingId(tech.id);
    setForm({ ...tech });
    setShowAddForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name) return;

    if (editingId) {
      updateTechStack(editingId, form);
    } else {
      addTechStack(form);
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <span>Kelola Tech Stack</span>
          </h3>
          <p className="text-xs text-slate-400">Tambah, edit, atau hapus daftar keahlian dan perkakas Anda</p>
        </div>

        {!showAddForm && (
          <button
            onClick={() => { resetForm(); setShowAddForm(true); }}
            className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Skill Baru</span>
          </button>
        )}
      </div>

      {/* Form Modal / Accordion */}
      {showAddForm && (
        <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-900 border border-indigo-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-indigo-300">
              {editingId ? 'Edit Item Tech Stack' : 'Tambah Item Tech Stack'}
            </h4>
            <button type="button" onClick={resetForm} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Nama Teknologi *</label>
              <input
                type="text"
                required
                placeholder="Contoh: React.js, FastAPI, Docker"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Kategori</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="DevOps & Tools">DevOps & Tools</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Tingkat Penguasaan</label>
              <select
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              >
                <option value="Expert">Expert</option>
                <option value="Advanced">Advanced</option>
                <option value="Intermediate">Intermediate</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Warna Akses (Hex)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={form.color || '#6366f1'}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                  className="h-9 w-12 rounded-lg cursor-pointer bg-transparent border-0"
                />
                <input
                  type="text"
                  value={form.color || '#6366f1'}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="px-3.5 py-1.5 text-xs text-slate-400 hover:text-white"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg"
            >
              Simpan Tech Stack
            </button>
          </div>
        </form>
      )}

      {/* Tech Stack List Table */}
      <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
        {techStack.map((tech) => (
          <div
            key={tech.id}
            className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between hover:bg-slate-900 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs"
                style={{ backgroundColor: `${tech.color || '#6366f1'}20`, color: tech.color || '#6366f1' }}
              >
                {tech.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{tech.name}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{tech.category}</span>
                  <span>•</span>
                  <span className="text-indigo-400 font-medium">{tech.level}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEditClick(tech)}
                className="p-1.5 text-slate-400 hover:text-cyan-300 rounded-lg hover:bg-slate-800"
                title="Edit"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Hapus ${tech.name} dari list tech stack?`)) {
                    deleteTechStack(tech.id);
                  }
                }}
                className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800"
                title="Hapus"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
