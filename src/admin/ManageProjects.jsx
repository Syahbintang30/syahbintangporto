import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Plus, Trash2, Edit2, FolderGit2, X, Star } from 'lucide-react';

export const ManageProjects = () => {
  const { projects, addProject, updateProject, deleteProject } = usePortfolioData();
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [form, setForm] = useState({
    title: '',
    category: 'Fullstack',
    description: '',
    longDescription: '',
    image: '',
    tagsStr: '',
    demoUrl: '',
    githubUrl: '',
    featured: false
  });

  const resetForm = () => {
    setForm({
      title: '',
      category: 'Fullstack',
      description: '',
      longDescription: '',
      image: '',
      tagsStr: '',
      demoUrl: '',
      githubUrl: '',
      featured: false
    });
    setEditingId(null);
    setShowAddForm(false);
  };

  const handleEditClick = (p) => {
    setEditingId(p.id);
    setForm({
      ...p,
      tagsStr: p.tags ? p.tags.join(', ') : ''
    });
    setShowAddForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title) return;

    const tagsArray = form.tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const projectPayload = {
      title: form.title,
      category: form.category,
      description: form.description,
      longDescription: form.longDescription || form.description,
      image: form.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      tags: tagsArray,
      demoUrl: form.demoUrl,
      githubUrl: form.githubUrl,
      featured: Boolean(form.featured)
    };

    if (editingId) {
      updateProject(editingId, projectPayload);
    } else {
      addProject(projectPayload);
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-indigo-400" />
            <span>Kelola Portofolio Proyek</span>
          </h3>
          <p className="text-xs text-slate-400">Tambah, edit, atau hapus proyek karya lunak Anda</p>
        </div>

        {!showAddForm && (
          <button
            onClick={() => { resetForm(); setShowAddForm(true); }}
            className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Proyek Baru</span>
          </button>
        )}
      </div>

      {/* Add / Edit Project Form */}
      {showAddForm && (
        <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-900 border border-indigo-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-indigo-300">
              {editingId ? 'Edit Proyek' : 'Tambah Proyek Baru'}
            </h4>
            <button type="button" onClick={resetForm} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Judul Proyek *</label>
              <input
                type="text"
                required
                placeholder="Contoh: AgroSmart Analytics Platform"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Kategori Proyek</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              >
                <option value="Fullstack">Fullstack</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Web App">Web App</option>
                <option value="Mobile App">Mobile App</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1">Deskripsi Ringkat</label>
              <input
                type="text"
                required
                placeholder="Penjelasan ringkas proyek dalam 1-2 kalimat..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1">Deskripsi Lengkap (Detail Modal)</label>
              <textarea
                rows={3}
                placeholder="Penjelasan detail fitur, arsitektur, dan teknologi..."
                value={form.longDescription}
                onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm resize-none"
              ></textarea>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1">URL Gambat / Screenshot Preview</label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1">Tech Stack Tags (Dipisah koma)</label>
              <input
                type="text"
                placeholder="React.js, Node.js, PostgreSQL, Tailwind CSS"
                value={form.tagsStr}
                onChange={(e) => setForm({ ...form, tagsStr: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">URL Live Demo</label>
              <input
                type="text"
                placeholder="https://my-app.vercel.app"
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">URL GitHub Repository</label>
              <input
                type="text"
                placeholder="https://github.com/syahbintang/repo"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div className="sm:col-span-2 flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="featuredCheck"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="w-4 h-4 rounded bg-slate-950 border-white/20 text-indigo-600 focus:ring-0"
              />
              <label htmlFor="featuredCheck" className="text-xs font-semibold text-amber-300 cursor-pointer">
                Tandai Sebagai Proyek Unggulan (Featured Project)
              </label>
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
              Simpan Proyek
            </button>
          </div>
        </form>
      )}

      {/* Projects List Table */}
      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="p-4 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between hover:bg-slate-900 transition-colors gap-4"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <img
                src={proj.image}
                alt={proj.title}
                className="w-14 h-10 object-cover rounded-lg flex-shrink-0 bg-slate-950"
              />
              <div className="truncate">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white truncate">{proj.title}</h4>
                  {proj.featured && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                </div>
                <span className="text-xs text-slate-400">{proj.category}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => handleEditClick(proj)}
                className="p-1.5 text-slate-400 hover:text-cyan-300 rounded-lg hover:bg-slate-800"
                title="Edit Proyek"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Hapus proyek ${proj.title}?`)) {
                    deleteProject(proj.id);
                  }
                }}
                className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800"
                title="Hapus Proyek"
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
