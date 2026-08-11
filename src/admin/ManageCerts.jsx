import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Plus, Trash2, Edit2, Award, X, ShieldCheck } from 'lucide-react';

export const ManageCerts = () => {
  const { certifications, addCertification, updateCertification, deleteCertification } = usePortfolioData();
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [form, setForm] = useState({
    title: '',
    issuer: '',
    date: '',
    credentialUrl: '',
    skillsStr: ''
  });

  const resetForm = () => {
    setForm({
      title: '',
      issuer: '',
      date: '',
      credentialUrl: '',
      skillsStr: ''
    });
    setEditingId(null);
    setShowAddForm(false);
  };

  const handleEditClick = (c) => {
    setEditingId(c.id);
    setForm({
      ...c,
      skillsStr: c.skills ? c.skills.join(', ') : ''
    });
    setShowAddForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title || !form.issuer) return;

    const skillsArray = form.skillsStr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: form.title,
      issuer: form.issuer,
      date: form.date,
      credentialUrl: form.credentialUrl,
      skills: skillsArray
    };

    if (editingId) {
      updateCertification(editingId, payload);
    } else {
      addCertification(payload);
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" />
            <span>Kelola Sertifikasi</span>
          </h3>
          <p className="text-xs text-slate-400">Tambah, edit, atau hapus sertifikat profesional Anda</p>
        </div>

        {!showAddForm && (
          <button
            onClick={() => { resetForm(); setShowAddForm(true); }}
            className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Sertifikat</span>
          </button>
        )}
      </div>

      {/* Form */}
      {showAddForm && (
        <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-900 border border-indigo-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-indigo-300">
              {editingId ? 'Edit Sertifikasi' : 'Tambah Sertifikasi Baru'}
            </h4>
            <button type="button" onClick={resetForm} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Nama Sertifikat *</label>
              <input
                type="text"
                required
                placeholder="Contoh: AWS Certified Cloud Practitioner"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Lembaga Penerbit *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Dicoding, Google, AWS"
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Bulan & Tahun Perolehan</label>
              <input
                type="text"
                placeholder="Desember 2024"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Link Verifikasi Kredensial</label>
              <input
                type="text"
                placeholder="https://coursera.org/verify/..."
                value={form.credentialUrl}
                onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-300 mb-1">Keterampilan Terkait (Dipisah koma)</label>
              <input
                type="text"
                placeholder="React.js, Node.js, Cloud Architecture"
                value={form.skillsStr}
                onChange={(e) => setForm({ ...form, skillsStr: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-sm"
              />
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
              Simpan Sertifikat
            </button>
          </div>
        </form>
      )}

      {/* Certs List */}
      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="p-4 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between hover:bg-slate-900 transition-colors"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                <div className="text-xs text-slate-400">
                  <span>{cert.issuer}</span> • <span>{cert.date}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => handleEditClick(cert)}
                className="p-1.5 text-slate-400 hover:text-cyan-300 rounded-lg hover:bg-slate-800"
                title="Edit Sertifikasi"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Hapus sertifikat ${cert.title}?`)) {
                    deleteCertification(cert.id);
                  }
                }}
                className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800"
                title="Hapus Sertifikasi"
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
