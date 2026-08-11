import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/initialData';

const DataContext = createContext();

const STORAGE_KEY = 'syah_bintang_porto_data_v1';
const ADMIN_PIN = '1234';

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading data from localStorage', e);
    }
    return initialData;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Error saving data to localStorage', e);
    }
  }, [data]);

  // Admin auth
  const loginAdmin = (pin) => {
    if (pin === ADMIN_PIN) {
      setIsAdminLoggedIn(true);
      return { success: true };
    }
    return { success: false, message: 'PIN Salah! Coba gunakan PIN default: 1234' };
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setIsAdminOpen(false);
  };

  // Profile actions
  const updateProfile = (updatedProfile) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updatedProfile }
    }));
  };

  // Tech Stack actions
  const addTechStack = (tech) => {
    const newItem = { ...tech, id: Date.now().toString() };
    setData((prev) => ({
      ...prev,
      techStack: [newItem, ...prev.techStack]
    }));
  };

  const updateTechStack = (id, updatedTech) => {
    setData((prev) => ({
      ...prev,
      techStack: prev.techStack.map((t) => (t.id === id ? { ...t, ...updatedTech } : t))
    }));
  };

  const deleteTechStack = (id) => {
    setData((prev) => ({
      ...prev,
      techStack: prev.techStack.filter((t) => t.id !== id)
    }));
  };

  // Projects actions
  const addProject = (project) => {
    const newItem = { ...project, id: 'proj-' + Date.now().toString() };
    setData((prev) => ({
      ...prev,
      projects: [newItem, ...prev.projects]
    }));
  };

  const updateProject = (id, updatedProject) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updatedProject } : p))
    }));
  };

  const deleteProject = (id) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id)
    }));
  };

  // Certification actions
  const addCertification = (cert) => {
    const newItem = { ...cert, id: 'cert-' + Date.now().toString() };
    setData((prev) => ({
      ...prev,
      certifications: [newItem, ...prev.certifications]
    }));
  };

  const updateCertification = (id, updatedCert) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...updatedCert } : c))
    }));
  };

  const deleteCertification = (id) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id)
    }));
  };

  // Export / Import / Reset
  const resetToDefault = () => {
    if (window.confirm('Apakah Anda yakin ingin mengembalikan semua data ke pengaturan awal (default)?')) {
      setData(initialData);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const exportDataJSON = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `syah_bintang_portfolio_backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importDataJSON = (importedData) => {
    try {
      if (importedData.profile && Array.isArray(importedData.techStack) && Array.isArray(importedData.projects)) {
        setData(importedData);
        return { success: true };
      }
      return { success: false, message: 'Format file JSON tidak sesuai struktur portofolio.' };
    } catch (e) {
      return { success: false, message: 'Gagal membaca file JSON: ' + e.message };
    }
  };

  return (
    <DataContext.Provider
      value={{
        profile: data.profile,
        techStack: data.techStack,
        projects: data.projects,
        certifications: data.certifications,
        isAdminOpen,
        setIsAdminOpen,
        isAdminLoggedIn,
        loginAdmin,
        logoutAdmin,
        updateProfile,
        addTechStack,
        updateTechStack,
        deleteTechStack,
        addProject,
        updateProject,
        deleteProject,
        addCertification,
        updateCertification,
        deleteCertification,
        resetToDefault,
        exportDataJSON,
        importDataJSON
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const usePortfolioData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('usePortfolioData must be used within DataProvider');
  }
  return context;
};
