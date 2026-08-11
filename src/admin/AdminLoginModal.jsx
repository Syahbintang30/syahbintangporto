import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Shield, KeyRound, Lock, X, AlertCircle } from 'lucide-react';

export const AdminLoginModal = ({ onClose }) => {
  const { loginAdmin } = usePortfolioData();
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = loginAdmin(pin);
    if (!res.success) {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="glass-panel w-full max-w-md rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-900/80 rounded-full border border-white/10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 mx-auto mb-4 shadow-lg shadow-indigo-600/20">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Admin Panel Access</h3>
          <p className="text-xs text-slate-400">Masukkan PIN Admin untuk mengelola data portofolio</p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">PIN Admin (Default: 1234)</label>
            <div className="relative">
              <input
                type="password"
                maxLength={8}
                required
                placeholder="• • • •"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-3 text-center tracking-widest text-lg font-bold rounded-xl bg-slate-900/90 border border-white/15 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                autoFocus
              />
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all"
          >
            Masuk Admin Panel
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-white/10 text-center text-[11px] text-slate-500">
          💡 Catatan: Data yang diubah akan tersimpan otomatis di local browser & dapat di-export ke JSON.
        </div>
      </div>
    </div>
  );
};
