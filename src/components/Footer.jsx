import React from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Code2, ArrowUp, Github, Linkedin, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  const { profile } = usePortfolioData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141416] border-t border-white/10 pt-16 pb-10 text-[#929292] text-xs font-mono relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Bio (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#f7f5f2] hover:bg-[#c496ff] flex items-center justify-center text-[#161618] font-mono font-black text-sm tracking-tighter shadow-md flex-shrink-0 transition-colors">
                SB
              </div>
              <div>
                <span className="font-bold text-[#f7f5f2] text-sm font-mono tracking-tight block">
                  {profile.name}
                </span>
                <span className="text-[11px] text-[#929292] font-mono block mt-0.5">
                  Software Engineer • IPB University
                </span>
              </div>
            </div>

            <p className="text-xs text-[#929292] leading-relaxed max-w-md pt-1">
              Software Engineering graduate from IPB University dedicated to engineering fast, scalable, and resilient web applications backed by clean code standards.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1b1b1f] border border-emerald-500/30 text-[11px] text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available for Full-time & Engineering Roles</span>
            </div>
          </div>

          {/* Column 2: Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[#f7f5f2] font-bold text-xs uppercase tracking-wider font-mono">
              // Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-[#c496ff] transition-colors flex items-center gap-1.5">
                  <span>→</span> About & Education
                </a>
              </li>
              <li>
                <a href="#competencies" className="hover:text-[#c496ff] transition-colors flex items-center gap-1.5">
                  <span>→</span> Core Competencies
                </a>
              </li>
              <li>
                <a href="#techstack" className="hover:text-[#c496ff] transition-colors flex items-center gap-1.5">
                  <span>→</span> Tech Stack & Tools
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#c496ff] transition-colors flex items-center gap-1.5">
                  <span>→</span> Featured Projects
                </a>
              </li>
              <li>
                <a href="#certifications" className="hover:text-[#c496ff] transition-colors flex items-center gap-1.5">
                  <span>→</span> Certifications
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Connect & Socials (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[#f7f5f2] font-bold text-xs uppercase tracking-wider font-mono">
              // Direct Connect
            </h4>
            <div className="space-y-2 text-xs text-[#929292]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#c496ff]" />
                <a href={`mailto:${profile.email}`} className="hover:text-[#f7f5f2] transition-colors">
                  {profile.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#a1d8c0]" />
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-2 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#1f1f23] border border-white/10 hover:border-[#c496ff] hover:text-[#f7f5f2] transition-all flex items-center gap-1.5 text-[11px]"
              >
                <Github className="w-3.5 h-3.5 text-[#c496ff]" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#1f1f23] border border-white/10 hover:border-[#c496ff] hover:text-[#f7f5f2] transition-all flex items-center gap-1.5 text-[11px]"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#c496ff]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#929292]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="px-3.5 py-1.5 rounded-xl bg-[#1f1f23] border border-white/10 text-[#929292] hover:text-[#f7f5f2] hover:border-[#c496ff]/50 transition-all flex items-center gap-1.5"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#c496ff]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
