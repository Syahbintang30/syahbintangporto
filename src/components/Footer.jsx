import React from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Code2, Shield, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const { profile, setIsAdminOpen } = usePortfolioData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141416] border-t border-white/10 pt-12 pb-8 text-[#929292] text-xs font-mono relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          {/* Logo & Subtitle */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#c496ff] flex items-center justify-center text-[#161618] font-bold">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-[#f7f5f2] text-sm tracking-tight block">
                {profile.name}
              </span>
              <span className="text-[10px] text-[#929292]">
                Software Engineer • IPB University
              </span>
            </div>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px]">
            <a href="#home" className="hover:text-[#f7f5f2] transition-colors">BERANDA</a>
            <a href="#about" className="hover:text-[#f7f5f2] transition-colors">TENTANG</a>
            <a href="#techstack" className="hover:text-[#f7f5f2] transition-colors">TECH STACK</a>
            <a href="#projects" className="hover:text-[#f7f5f2] transition-colors">PORTOFOLIO</a>
            <a href="#certifications" className="hover:text-[#f7f5f2] transition-colors">SERTIFIKASI</a>
            <a href="#contact" className="hover:text-[#f7f5f2] transition-colors">KONTAK</a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-[#222226] border border-white/10 text-[#929292] hover:text-[#f7f5f2] transition-all flex items-center gap-1.5 text-[11px]"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#c496ff]" />
          </button>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#929292]">
          <p>
            © {new Date().getFullYear()} {profile.name}. Inspired by Blueprint Aesthetic.
          </p>

          <div>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="text-[#929292] hover:text-[#c496ff] transition-colors flex items-center gap-1 hover:underline"
              title="Akses Admin Panel"
            >
              <Shield className="w-3.5 h-3.5 text-[#c496ff]" />
              <span>ADMIN PANEL (PIN: 1234)</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
