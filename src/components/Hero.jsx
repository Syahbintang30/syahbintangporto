import React from 'react';
import { usePortfolioData } from '../context/DataContext';
import { ArrowRight, Download, Github, Linkedin, Mail, GraduationCap } from 'lucide-react';

export const Hero = () => {
  const { profile } = usePortfolioData();

  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden min-h-[85vh] flex items-center justify-center">
      {/* Background Subtle Gradient Mask */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c496ff]/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-[#8942e4]/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div className="flex flex-col items-center">
          
          {/* Blueprint Monospace Badge Indicator */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#222226] border border-white/10 mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
            <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
              {profile.subtitle}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#f7f5f2] tracking-tight leading-[1.08] max-w-4xl mb-6">
            Hi, I'm <span className="text-[#c496ff]">{profile.name}</span>
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#929292] max-w-3xl mb-8 flex flex-wrap items-center justify-center gap-2">
            <span>{profile.title}</span>
            <span className="text-[#c496ff] font-mono">•</span>
            <span className="text-[#f7f5f2] font-mono text-lg sm:text-xl">
              Web & Systems Engineer
            </span>
          </h2>

          {/* Tagline / Bio */}
          <p className="text-base sm:text-lg text-[#929292] max-w-2xl font-normal leading-relaxed mb-10">
            {profile.bio}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <a
              href="#projects"
              className="btn-blueprint-primary px-6 py-3.5 text-xs tracking-wider uppercase flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="btn-blueprint-secondary px-6 py-3.5 text-xs tracking-wider uppercase flex items-center gap-2"
            >
              <span>Get In Touch</span>
            </a>

            <a
              href={profile.cvUrl || '#'}
              download
              onClick={(e) => {
                if (profile.cvUrl === '#') {
                  e.preventDefault();
                  alert('CV URL dapat diperbarui melalui Admin Panel!');
                }
              }}
              className="px-5 py-3.5 font-mono text-xs text-[#929292] hover:text-[#f7f5f2] border border-white/10 hover:border-white/20 rounded-xl transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#c496ff]" />
              <span>Resume PDF</span>
            </a>
          </div>

          {/* Social Quick Links */}
          <div className="flex items-center gap-3 mb-16">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-[#929292] hover:text-[#f7f5f2] bg-[#222226] hover:bg-[#2a2a30] border border-white/10 rounded-xl transition-all hover:scale-105"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-[#929292] hover:text-[#f7f5f2] bg-[#222226] hover:bg-[#2a2a30] border border-white/10 rounded-xl transition-all hover:scale-105"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="p-3 text-[#929292] hover:text-[#f7f5f2] bg-[#222226] hover:bg-[#2a2a30] border border-white/10 rounded-xl transition-all hover:scale-105"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Stats Bar */}
          <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4">
            {profile.stats?.map((stat, idx) => (
              <div
                key={idx}
                className="blueprint-card p-6 rounded-2xl text-center flex flex-col items-center justify-center"
              >
                <span className="text-2xl lg:text-3xl font-bold font-mono text-[#f7f5f2] mb-1">
                  {stat.value}
                </span>
                <span className="text-[11px] font-mono text-[#929292] uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
