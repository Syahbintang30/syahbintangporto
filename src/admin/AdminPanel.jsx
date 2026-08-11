import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { ManageProfile } from './ManageProfile';
import { ManageTechStack } from './ManageTechStack';
import { ManageProjects } from './ManageProjects';
import { ManageCerts } from './ManageCerts';
import { 
  User, Layers, FolderGit2, Award, Download, Upload, RotateCcw, LogOut, X, ShieldCheck 
} from 'lucide-react';

export const AdminPanel = ({ onClose }) => {
  const { 
    logoutAdmin, resetToDefault, exportDataJSON, importDataJSON 
  } = usePortfolioData();
  const [activeTab, setActiveTab] = useState('profile');
  const [importStatus, setImportStatus] = useState(null);

  const tabs = [
    { id: 'profile', label: 'Profil & Bio', icon: User },
    { id: 'tech', label: 'Tech Stack', icon: Layers },
    { id: 'projects', label: 'Proyek', icon: FolderGit2 },
    { id: 'certs', label: 'Sertifikasi', icon: Award },
    { id: 'settings', label: 'Backup & Reset', icon: Download },
  ];

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        const res = importDataJSON(parsed);
        if (res.success) {
          setImportStatus({ success: true, message: 'Berhasil mengimpor data portofolio dari file JSON!' });
        } else {
          setImportStatus({ success: false, message: res.message });
        }
      } catch (err) {
        setImportStatus({ success: false, message: 'Format JSON tidak valid' });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="glass-panel w-full max-w-5xl h-[85vh] rounded-3xl border border-white/15 shadow-2xl flex flex-col md:flex-row overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Header / Desktop Sidebar */}
        <div className="w-full md:w-64 bg-slate-950/80 border-b md:border-b-0 md:border-r border-white/10 p-5 flex flex-col justify-between flex-shrink-0">
          <div>
            <div className="flex items-center justify-between md:justify-start gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-600/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-sm">Admin Portal</h3>
                <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider block">Live Editor</span>
              </div>
              <button
                onClick={onClose}
                className="md:hidden p-1.5 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/25 border border-indigo-400/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Logout & Close */}
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2 mt-4">
            <button
              onClick={logoutAdmin}
              className="w-full py-2 px-3 text-xs font-bold text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar Admin</span>
            </button>

            <button
              onClick={onClose}
              className="hidden md:flex w-full py-2 px-3 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-white/10 rounded-xl items-center justify-center gap-2"
            >
              <X className="w-3.5 h-3.5" />
              <span>Tutup Portal</span>
            </button>
          </div>
        </div>

        {/* Content View */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-[#090d16]/70">
          {activeTab === 'profile' && <ManageProfile />}
          {activeTab === 'tech' && <ManageTechStack />}
          {activeTab === 'projects' && <ManageProjects />}
          {activeTab === 'certs' && <ManageCerts />}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-white/10">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Download className="w-5 h-5 text-indigo-400" />
                  <span>Backup, Export & Restore Data</span>
                </h3>
                <p className="text-xs text-slate-400">Simpan cadangan data Anda atau reset ke data awal</p>
              </div>

              {importStatus && (
                <div className={`p-4 rounded-xl text-xs font-semibold ${importStatus.success ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-red-500/20 text-red-300 border border-red-500/30'}`}>
                  {importStatus.message}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Export JSON */}
                <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
                  <Download className="w-8 h-8 text-indigo-400" />
                  <h4 className="font-bold text-white text-base">Export Data ke JSON</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Unduh file `.json` cadangan yang berisi seluruh data profil, tech stack, proyek, dan sertifikasi Anda.
                  </p>
                  <button
                    onClick={exportDataJSON}
                    className="w-full py-2.5 px-4 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl flex items-center justify-center gap-2 shadow-md"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Backup JSON</span>
                  </button>
                </div>

                {/* Import JSON */}
                <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
                  <Upload className="w-8 h-8 text-cyan-400" />
                  <h4 className="font-bold text-white text-base">Import Data dari JSON</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Unggah file backup JSON untuk memulihkan seluruh konten portofolio secara instan.
                  </p>
                  <label className="w-full py-2.5 px-4 text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md">
                    <Upload className="w-4 h-4 text-cyan-400" />
                    <span>Pilih File JSON...</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Danger Zone: Reset to Initial Data */}
              <div className="p-6 rounded-2xl bg-red-950/30 border border-red-500/20 space-y-3 mt-8">
                <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Data ke Pengaturan Awal (Initial Seed)</span>
                </div>
                <p className="text-xs text-slate-400">
                  Aksi ini akan menghapus perubahan local dan mengembalikan data portofolio bawaan untuk **Syah Bintang** (Software Engineer - IPB University).
                </p>
                <button
                  onClick={resetToDefault}
                  className="py-2 px-4 text-xs font-bold text-red-300 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-xl flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Semua Data</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
