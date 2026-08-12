import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioData } from '../context/DataContext';
import { 
  Code2, Globe, FileCode, Code, Palette, Layout, Server, Cpu, Terminal, Zap,
  Database, Layers, GitBranch, Box, Send, Wrench, Sparkles, CheckCircle2
} from 'lucide-react';

export const TechStack = () => {
  const { techStack } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps & Tools'];

  const filteredTech = activeCategory === 'All'
    ? techStack
    : techStack.filter((item) => item.category === activeCategory);

  const getIconComponent = (iconName) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Globe': return Globe;
      case 'FileCode': return FileCode;
      case 'Code': return Code;
      case 'Palette': return Palette;
      case 'Layout': return Layout;
      case 'Server': return Server;
      case 'Cpu': return Cpu;
      case 'Terminal': return Terminal;
      case 'Zap': return Zap;
      case 'Database': return Database;
      case 'Layers': return Layers;
      case 'GitBranch': return GitBranch;
      case 'Box': return Box;
      case 'Send': return Send;
      default: return Wrench;
    }
  };

  // Group tech items by category for structured display
  const techGrouped = {
    Frontend: filteredTech.filter((t) => t.category === 'Frontend'),
    Backend: filteredTech.filter((t) => t.category === 'Backend'),
    Database: filteredTech.filter((t) => t.category === 'Database'),
    'DevOps & Tools': filteredTech.filter((t) => t.category === 'DevOps & Tools')
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: [0.19, 1, 0.22, 1] } 
    }
  };

  return (
    <section id="techstack" className="py-24 relative bg-[#1b1b1b] overflow-hidden border-t border-white/10">
      
      {/* Subtle Grid Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: `linear-gradient(#f7f5f2 1px, transparent 1px), linear-gradient(90deg, #f7f5f2 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* Subtle Purple Glow */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] bg-[#c496ff]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Grid matching blueprintapps.io */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sticky Header & Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#222226] border border-[#c496ff]/30 shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#c496ff] animate-pulse"></span>
              <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase font-semibold">
                // OUR TECHNOLOGIES
              </span>
            </div>

            {/* Title & Subtitle */}
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f7f5f2] tracking-tight leading-[1.1]">
              Full-stack & DevOps — <span className="text-[#c496ff]">engineered for scale.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#929292] font-normal leading-relaxed max-w-md">
              Technologies, frameworks, databases, and software engineering tools leveraged daily to build fast, scalable, and resilient web applications.
            </p>

            {/* Category Filter Pills */}
            <div className="pt-4">
              <span className="font-mono text-xs text-[#929292] tracking-wider uppercase block mb-3 font-semibold">
                FILTER BY CATEGORY
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-300 uppercase tracking-wider relative ${
                      activeCategory === cat
                        ? 'bg-[#c496ff] text-[#161618] shadow-lg shadow-[#c496ff]/20 font-bold'
                        : 'bg-[#222226]/80 text-[#929292] hover:text-[#f7f5f2] border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary Stat Pill */}
            <div className="pt-2">
              <div className="p-4 rounded-2xl bg-[#222226]/60 border border-white/10 flex items-center justify-between max-w-md">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#c496ff]/10 text-[#c496ff]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-xs font-bold text-[#f7f5f2]">Clean Architecture</div>
                    <div className="text-[11px] font-mono text-[#929292]">Production-ready standards</div>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#a1d8c0] font-bold">100% READY</span>
              </div>
            </div>

          </div>

          {/* Right Column: Categorized Technology Grid (blueprintapps.io style) */}
          <div className="lg:col-span-7 space-y-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                variants={containerVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                className="space-y-10"
              >
                {Object.entries(techGrouped).map(([categoryName, items]) => {
                  if (items.length === 0) return null;

                  return (
                    <div key={categoryName} className="space-y-4">
                      
                      {/* Sub-Category Header Label */}
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#a1d8c0] uppercase tracking-wider">
                          // {categoryName}
                        </span>
                        <div className="flex-1 h-[1px] bg-white/10"></div>
                        <span className="font-mono text-[11px] text-[#929292]">
                          {items.length} {items.length === 1 ? 'tool' : 'tools'}
                        </span>
                      </div>

                      {/* Horizontal Pill Cards Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {items.map((tech) => {
                          const IconComp = getIconComponent(tech.icon);
                          return (
                            <motion.div
                              key={tech.id}
                              variants={itemVariants}
                              className="bg-[#222226]/90 backdrop-blur-md border border-white/10 hover:border-[#c496ff]/50 rounded-2xl p-3.5 px-4.5 flex items-center justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group cursor-pointer"
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                {/* Colored Icon Container */}
                                <div 
                                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 shadow-md"
                                  style={{ 
                                    backgroundColor: tech.color ? `${tech.color}15` : '#242428',
                                    border: `1px solid ${tech.color ? `${tech.color}40` : 'rgba(255,255,255,0.1)'}` 
                                  }}
                                >
                                  <IconComp 
                                    className="w-5 h-5 transition-colors" 
                                    style={{ color: tech.color || '#c496ff' }} 
                                  />
                                </div>

                                {/* Tech Name */}
                                <div className="truncate">
                                  <h3 className="font-mono text-sm font-bold text-[#f7f5f2] group-hover:text-[#c496ff] transition-colors truncate">
                                    {tech.name}
                                  </h3>
                                </div>
                              </div>

                              {/* Proficiency Level Badge */}
                              <span className="font-mono text-[10px] font-semibold text-[#a1d8c0] bg-[#a1d8c0]/10 border border-[#a1d8c0]/20 px-2.5 py-0.5 rounded-full flex-shrink-0 ml-2">
                                {tech.level}
                              </span>
                            </motion.div>
                          );
                        })}
                      </div>

                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

