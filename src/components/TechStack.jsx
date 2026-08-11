import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { 
  Code2, Globe, FileCode, Code, Palette, Layout, Server, Cpu, Terminal, Zap,
  Database, Layers, GitBranch, Box, Send, Wrench
} from 'lucide-react';

export const TechStack = () => {
  const { techStack } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = ['Semua', 'Frontend', 'Backend', 'Database', 'DevOps & Tools'];

  const filteredTech = activeCategory === 'Semua'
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

  return (
    <section id="techstack" className="py-20 relative bg-[#141416] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222226] border border-white/10 mb-3">
            <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
            <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
              SKILLS & TOOLKIT
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Tech <span className="text-[#c496ff]">Stack</span> & Tools
          </h2>
          <p className="mt-3 text-[#929292] text-base max-w-2xl mx-auto">
            Technologies, frameworks, databases, and software engineering tools I use daily.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 uppercase tracking-wider ${
                activeCategory === cat
                  ? 'bg-[#c496ff] text-[#161618] shadow-md shadow-[#c496ff]/20'
                  : 'bg-[#222226] text-[#929292] hover:text-[#f7f5f2] border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredTech.map((tech) => {
            const IconComp = getIconComponent(tech.icon);
            return (
              <div
                key={tech.id}
                className="blueprint-card p-4 rounded-2xl flex flex-col items-center justify-between text-center group cursor-pointer"
              >
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 bg-[#18181b] border border-white/10"
                >
                  <IconComp className="w-5 h-5 text-[#c496ff]" />
                </div>

                <div>
                  <h3 className="font-bold text-xs text-[#f7f5f2] group-hover:text-[#c496ff] transition-colors mb-1">
                    {tech.name}
                  </h3>
                  <span className="inline-block text-[10px] font-mono font-semibold text-[#a1d8c0] px-2 py-0.5 rounded-full bg-[#a1d8c0]/10 border border-[#a1d8c0]/20">
                    {tech.level}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTech.length === 0 && (
          <div className="text-center py-12 text-[#929292] font-mono text-xs">
            Belum ada item tech stack dalam kategori ini.
          </div>
        )}

      </div>
    </section>
  );
};
