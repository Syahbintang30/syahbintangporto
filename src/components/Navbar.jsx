import React, { useState, useEffect } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Code2, Menu as MenuIcon, X, Shield, UserCheck } from 'lucide-react';

export const Navbar = () => {
  const { profile, setIsAdminOpen, isAdminLoggedIn } = usePortfolioData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Competencies', href: '#competencies' },
    { name: 'Tech Stack', href: '#techstack' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4">
        <div className="max-w-6xl mx-auto bg-[#242424]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2.5 px-5 flex items-center justify-between shadow-2xl transition-all duration-300">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-xl bg-[#f7f5f2] flex items-center justify-center text-[#1b1b1b] font-mono font-bold group-hover:bg-[#c496ff] transition-colors">
              SB
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm tracking-tight text-[#f7f5f2] group-hover:text-[#c496ff] transition-colors">
                {profile.name}
              </span>
              <span className="text-[10px] font-mono text-[#929292] tracking-wider uppercase flex items-center gap-1">
                <span>SOFTWARE ENGINEER</span>
                <span className="w-1 h-1 rounded-full bg-[#c496ff]"></span>
                <span>IPB</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-6 font-mono text-xs text-[#929292]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#f7f5f2] transition-colors relative py-1 group/link"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#c496ff] group-hover/link:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Right Action CTA & Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdminOpen(true)}
              className={`hidden sm:flex px-3 py-1.5 text-xs font-mono font-medium rounded-xl items-center gap-1.5 border transition-all ${
                isAdminLoggedIn
                  ? 'bg-[#a1d8c0]/15 text-[#a1d8c0] border-[#a1d8c0]/30 hover:bg-[#a1d8c0]/25'
                  : 'bg-[#1b1b1b] text-[#929292] hover:text-[#f7f5f2] border-white/10 hover:border-[#c496ff]/40'
              }`}
            >
              {isAdminLoggedIn ? (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-[#a1d8c0]" />
                  <span>Admin Active</span>
                </>
              ) : (
                <>
                  <Shield className="w-3.5 h-3.5 text-[#c496ff]" />
                  <span>Admin</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              className="px-4 py-2 text-xs font-mono font-bold bg-[#f7f5f2] text-[#1b1b1b] hover:bg-[#c496ff] hover:text-[#1b1b1b] rounded-xl transition-all duration-300 shadow-md"
            >
              Hire Talent
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-[#f7f5f2] bg-[#1b1b1b] border border-white/10 rounded-xl"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#1b1b1b]/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 animate-in fade-in duration-300">
          <div className="flex flex-col items-center justify-center space-y-6 text-center">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-3xl font-extrabold text-[#f7f5f2] hover:text-[#c496ff] transition-colors tracking-tight"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 max-w-sm mx-auto w-full pt-8 border-t border-white/10">
            <button
              onClick={() => {
                setMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="w-full py-3 font-mono text-xs font-bold text-[#c496ff] bg-[#242424] border border-[#c496ff]/30 rounded-xl"
            >
              KELOLA CONTENT (ADMIN)
            </button>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center py-3 font-mono text-xs font-bold bg-[#f7f5f2] text-[#1b1b1b] rounded-xl"
            >
              HUBUNGI SYAH BINTANG
            </a>
          </div>
        </div>
      )}
    </>
  );
};
