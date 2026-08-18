import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePortfolioData } from '../context/DataContext';
import { 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  GraduationCap, 
  Code2, 
  MapPin 
} from 'lucide-react';

export const ParallaxHero = () => {
  const { profile } = usePortfolioData();

  // Subtle 3D card tilt
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#141416]">
      
      {/* Blueprint Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none -z-10" 
        style={{
          backgroundImage: `
            linear-gradient(#f7f5f2 1px, transparent 1px), 
            linear-gradient(90deg, #f7f5f2 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Atmospheric Ambient Glows */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-[#FACC15]/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[550px] h-[550px] bg-[#a1d8c0]/8 rounded-full blur-[180px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* ======================================================== */}
          {/* LEFT COLUMN: Clean Identity, Headline & Actions          */}
          {/* ======================================================== */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#f7f5f2] tracking-tight leading-[1.08] mb-4">
              Hi, I'm <span className="text-[#FACC15]">Syah Bintang</span>
            </h1>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#f7f5f2] mb-6">
              Full-Stack Developer
            </h2>

            {/* Clean Bio Description */}
            <p className="text-base sm:text-lg text-[#9fa0a6] max-w-xl font-normal leading-relaxed mb-8">
              Full-Stack Developer based in <strong className="text-[#f7f5f2]">Depok, Indonesia</strong> and graduate in <strong className="text-[#FACC15]">Software Engineering from IPB University</strong>. Experienced in building production web applications using Laravel, React, and PostgreSQL with a focus on speed, clean code, and great user experience.
            </p>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-10">
              <span className="px-3 py-1.5 rounded-lg bg-[#222226] border border-[#FF2D20]/30 font-mono text-xs text-[#FF2D20] font-semibold">
                Laravel / PHP
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#222226] border border-white/5 font-mono text-xs text-[#a1d8c0]">
                React / Next.js
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#222226] border border-white/5 font-mono text-xs text-[#FACC15]">
                Node.js / Express
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#222226] border border-white/5 font-mono text-xs text-[#61DAFB]">
                PostgreSQL / MySQL
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#222226] border border-white/5 font-mono text-xs text-[#f7f5f2]">
                TypeScript & Tailwind
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="btn-blueprint-primary px-7 py-3.5 text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg w-full sm:w-auto text-center group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="btn-blueprint-secondary px-6 py-3.5 text-xs tracking-wider uppercase flex items-center justify-center gap-2 w-full sm:w-auto text-center"
              >
                <Mail className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Connect Links */}
            <div className="flex items-center gap-3 pt-6 border-t border-white/10 w-full">
              <span className="font-mono text-xs text-[#6b6b70] uppercase mr-2">Connect:</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-[#929292] hover:text-[#f7f5f2] bg-[#222226] hover:bg-[#2e2e34] border border-white/10 rounded-xl transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-[#929292] hover:text-[#f7f5f2] bg-[#222226] hover:bg-[#2e2e34] border border-white/10 rounded-xl transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="p-2.5 text-[#929292] hover:text-[#f7f5f2] bg-[#222226] hover:bg-[#2e2e34] border border-white/10 rounded-xl transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: Clean Developer Portrait Card               */}
          {/* ======================================================== */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                transformStyle: "preserve-3d"
              }}
              className="relative w-full max-w-[360px] sm:max-w-[390px] transition-transform duration-200 ease-out"
            >
              
              {/* Subtle Ambient Backlight */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FACC15]/20 to-[#a1d8c0]/20 rounded-3xl blur-xl -z-10 opacity-70"></div>

              {/* Main Clean Card Frame */}
              <div className="rounded-3xl bg-[#1b1b1f] border border-white/10 p-3 sm:p-3.5 shadow-2xl relative overflow-hidden flex flex-col gap-3">
                
                {/* Portrait Photo Container with Proper Face Centering */}
                <div className="relative w-full aspect-[4/4.6] rounded-2xl overflow-hidden bg-[#141416] border border-white/5">
                  <img
                    src={profile.avatarUrl || '/syahbintang.png'}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: '50% 64%' }}
                  />
                </div>

                {/* Clean Profile Details Bar Below Photo */}
                <div className="p-3 rounded-xl bg-[#141416] border border-white/5 flex items-center justify-between text-left">
                  <div>
                    <div className="text-sm font-bold text-[#f7f5f2]">
                      Syah Bintang
                    </div>
                    <div className="text-xs font-mono text-[#FACC15] mt-0.5">
                      Full-Stack Developer
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[11px] font-mono text-[#929292] flex items-center gap-1 justify-end">
                      <MapPin className="w-3 h-3 text-[#a1d8c0]" />
                      <span>Depok, ID</span>
                    </div>
                    <div className="text-[10px] font-mono text-[#6b6b70] mt-0.5">
                      IPB University
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
