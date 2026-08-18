import React, { useState, useEffect } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Code2, Menu as MenuIcon, X, Terminal } from 'lucide-react';

export const Navbar = () => {
  const { profile } = usePortfolioData();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Competencies', href: '#competencies' },
    { name: 'Tech Stack', href: '#techstack' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
  ];

  return (
    <>
      {/* Floating Centered Capsule Navbar */}
      <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl">
        <div className="bg-[#18181b]/85 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-full p-2 px-3 sm:px-5 flex items-center justify-between shadow-2xl transition-all duration-300">

          {/* Left Standalone SB Box Logo */}
          <a href="#home" className="flex items-center group" title="Syah Bintang">
            <div className="w-9 h-9 rounded-xl bg-[#f7f5f2] flex items-center justify-center text-[#161618] font-mono font-black text-xs tracking-tighter group-hover:bg-[#FACC15] transition-all shadow-md">
              SB
            </div>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 font-mono text-xs text-[#929292]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#f7f5f2] transition-colors relative py-1 group/link"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#FACC15] group-hover/link:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Right Action Button & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="px-4 sm:px-5 py-2 text-xs font-mono font-bold bg-[#f7f5f2] text-[#161618] hover:bg-[#FACC15] hover:text-[#161618] rounded-xl transition-all duration-300 shadow-md whitespace-nowrap"
            >
              Contact Me
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-[#f7f5f2] bg-[#242424] border border-white/10 rounded-xl"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 top-20 z-40 bg-[#141416]/95 backdrop-blur-2xl p-6 flex flex-col justify-between md:hidden animate-in fade-in duration-200">
          <div className="flex flex-col space-y-4 pt-6 text-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 font-mono text-sm font-bold text-[#f7f5f2] hover:text-[#FACC15] border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 max-w-sm mx-auto w-full pt-8 border-t border-white/10">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl bg-[#f7f5f2] text-xs font-mono font-bold text-[#161618] hover:bg-[#FACC15] text-center transition-all shadow-md uppercase"
            >
              Contact Syah Bintang
            </a>
          </div>
        </div>
      )}
    </>
  );
};
