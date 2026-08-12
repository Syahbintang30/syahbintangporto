import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePortfolioData } from '../context/DataContext';
import { ArrowDown, Code2, Terminal, Cpu, Database, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

export const ParallaxHero = () => {
  const { profile } = usePortfolioData();
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Parallax offsets for floating scattered cards
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -320]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const y5 = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const y6 = useTransform(scrollYProgress, [0, 1], [0, 280]);

  // Center headline opacity & scale
  const centerOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.15]);
  const centerScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);

  // Floating Technical Showcase Cards (Replacing generic AI photo slop with real dev visual elements)
  const floatingCards = [
    {
      id: 1,
      y: y1,
      pos: "top-[14%] left-[3%] sm:left-[7%]",
      size: "w-52 sm:w-72",
      badge: "ACADEMIC FOUNDATION",
      title: "IPB University",
      desc: "Software Engineering (TRPL)",
      icon: Cpu,
      accent: "#c496ff",
      codeSnippet: "GPA: 3.80 / 4.00"
    },
    {
      id: 2,
      y: y2,
      pos: "top-[16%] right-[4%] sm:right-[8%]",
      size: "w-56 sm:w-76",
      badge: "SYSTEM ARCHITECTURE",
      title: "REST & Microservices",
      desc: "Node.js, Express, Python FastAPI",
      icon: Terminal,
      accent: "#a1d8c0",
      codeSnippet: "GET /api/v1/health -> 200 OK"
    },
    {
      id: 3,
      y: y3,
      pos: "top-[50%] left-[2%] sm:left-[5%]",
      size: "w-48 sm:w-68",
      badge: "FEATURED PROJECT",
      title: "AgroSmart Analytics",
      desc: "IoT & Precision Agriculture Web",
      icon: Layers,
      accent: "#c496ff",
      codeSnippet: "React.js + PostgreSQL"
    },
    {
      id: 4,
      y: y4,
      pos: "top-[52%] right-[3%] sm:right-[6%]",
      size: "w-52 sm:w-72",
      badge: "DATA PERSISTENCE",
      title: "Relational & NoSQL DB",
      desc: "PostgreSQL, MySQL, MongoDB, Redis",
      icon: Database,
      accent: "#61DAFB",
      codeSnippet: "EXPLAIN ANALYZE SELECT..."
    },
    {
      id: 5,
      y: y5,
      pos: "top-[80%] left-[10%] sm:left-[16%]",
      size: "w-52 sm:w-72",
      badge: "FRONTEND EXCELLENCE",
      title: "Modern React & Next.js",
      desc: "TypeScript, Tailwind & Motion UI",
      icon: Code2,
      accent: "#a1d8c0",
      codeSnippet: "const app = useAppStore()"
    },
    {
      id: 6,
      y: y6,
      pos: "top-[84%] right-[10%] sm:right-[14%]",
      size: "w-48 sm:w-64",
      badge: "CONTAINER & DEVOPS",
      title: "Docker & CI/CD",
      desc: "Git Workflow & AWS Deployments",
      icon: Sparkles,
      accent: "#c496ff",
      codeSnippet: "docker build -t app:latest ."
    }
  ];

  return (
    <section ref={targetRef} id="home" className="relative h-[220vh] w-full bg-[#1b1b1b] overflow-hidden">

      {/* Subtle Blueprint Grid Background */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none -z-10" style={{
        backgroundImage: `linear-gradient(#f7f5f2 1px, transparent 1px), linear-gradient(90deg, #f7f5f2 1px, transparent 1px)`,
        backgroundSize: '36px 36px'
      }}></div>

      {/* Subtle Background Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c496ff]/5 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Parallax Floating Tech Cards & Photo Card */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {floatingCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={card.id}
              style={{ y: card.y }}
              className={`absolute ${card.pos} ${card.size} pointer-events-auto group cursor-pointer`}
            >
              <div className="p-4 rounded-2xl bg-[#222226]/90 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-300 group-hover:border-[#c496ff]/40 group-hover:translate-y-[-2px]">
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-[#c496ff]">
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-[#929292] uppercase">
                      {card.badge}
                    </span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a1d8c0]"></span>
                </div>

                {/* Title & Desc */}
                <h4 className="text-sm font-bold text-[#f7f5f2] mb-1 group-hover:text-[#c496ff] transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs text-[#929292] mb-3 leading-snug">
                  {card.desc}
                </p>

                {/* Micro Code Snippet Tag */}
                <div className="px-2.5 py-1 rounded-md bg-[#161618] border border-white/5 font-mono text-[11px] text-[#a1d8c0] flex items-center gap-1.5">
                  <span className="text-[#c496ff] font-bold">&gt;</span>
                  <span className="truncate">{card.codeSnippet}</span>
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Prominent Center Photo Showcase Card in Middle Parallax Deck */}
        <motion.div
          style={{ y: y4 }}
          className="absolute top-[44%] left-1/2 -translate-x-1/2 pointer-events-auto z-20 group cursor-pointer"
        >
          <div className="w-56 h-72 sm:w-64 sm:h-84 rounded-3xl overflow-hidden border-2 border-[#c496ff]/50 shadow-2xl p-1.5 bg-[#242424]/95 backdrop-blur-xl transition-all duration-500 group-hover:scale-105 group-hover:border-[#c496ff] relative">
            <img
              src={profile.avatarUrl || '/syahbintang.png'}
              alt={profile.name}
              className="w-full h-full object-cover rounded-2xl transition-all duration-500"
            />
            
            {/* Bottom Card Glassmorphic Overlay Tag */}
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#141416]/90 backdrop-blur-md border border-white/10 text-left">
              <div className="text-xs font-bold font-mono text-[#f7f5f2] flex items-center justify-between">
                <span>Syah Bintang</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <div className="text-[10px] font-mono text-[#a1d8c0] truncate mt-0.5">
                Software Engineer • IPB University
              </div>
            </div>
          </div>

          {/* Live Indicator Badge */}
          <div className="absolute -top-2.5 -right-2.5 px-3 py-1 rounded-full bg-[#161618] border border-emerald-500/50 text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 shadow-xl z-30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>READY TO HIRE</span>
          </div>
        </motion.div>
      </div>

      {/* Center Fixed Headline & CTA Block */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center z-20 pointer-events-none px-4 pt-12">
        <motion.div 
          style={{ opacity: centerOpacity, scale: centerScale }}
          className="max-w-4xl text-center pointer-events-auto flex flex-col items-center"
        >
          {/* Clean Monospace Eyebrow Text */}
          <div className="flex items-center justify-center gap-2 mb-4 font-mono text-xs text-[#a1d8c0] tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>SOFTWARE ENGINEER • IPB UNIVERSITY GRADUATE</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#f7f5f2] tracking-tight leading-[1.08] mb-6">
            Building Scalable Systems & <span className="text-[#c496ff]">Modern Web Apps</span>
          </h1>

          <p className="text-base sm:text-lg text-[#929292] max-w-2xl font-normal leading-relaxed mb-8">
            Hello! I'm <span className="text-[#f7f5f2] font-semibold">Syah Bintang</span>, a Software Engineering graduate from IPB University. Focused on engineering fast, scalable, and responsive full-stack web applications backed by clean code standards.
          </p>

          {/* Bottom Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3.5 text-xs font-mono font-bold uppercase bg-[#f7f5f2] text-[#1b1b1b] hover:bg-[#c496ff] rounded-xl transition-all duration-300 shadow-xl flex items-center gap-2"
            >
              <span>Explore Portfolio</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 text-xs font-mono font-medium uppercase bg-[#242424]/80 text-[#f7f5f2] hover:text-[#c496ff] border border-white/10 hover:border-[#c496ff]/40 rounded-xl transition-all backdrop-blur-md"
            >
              <span>Contact Me</span>
            </a>
          </div>

          <div className="mt-10 text-[#929292] font-mono text-[11px] animate-bounce flex items-center gap-2">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#c496ff]" />
          </div>
        </motion.div>
      </div>

    </section>
  );
};
