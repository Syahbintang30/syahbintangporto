import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { ProjectModal } from './ProjectModal';
import { ExternalLink, Github, Eye } from 'lucide-react';

export const Projects = () => {
  const { projects } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['Semua', ...Array.from(new Set(projects.map((p) => p.category))).filter(Boolean)];

  const filteredProjects = activeCategory === 'Semua'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222226] border border-white/10 mb-3">
            <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
            <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
              SELECTED WORKS & PROJECTS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Software <span className="text-[#c496ff]">Portfolio</span>
          </h2>
          <p className="mt-3 text-[#929292] text-base max-w-2xl mx-auto">
            A showcase of web platforms, APIs, and software engineering systems I have built.
          </p>
        </div>

        {/* Category Filter Tabs */}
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

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="blueprint-card rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Project Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#18181b]">
                  <img
                    src={project.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222226] via-transparent to-transparent opacity-90"></div>
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-mono font-bold text-[#c496ff] bg-[#161618]/90 border border-white/10 rounded-full uppercase backdrop-blur-md">
                    {project.category}
                  </span>

                  {project.featured && (
                    <span className="absolute top-4 right-4 px-2.5 py-1 text-[10px] font-mono font-bold text-[#a1d8c0] bg-[#161618]/90 border border-[#a1d8c0]/30 rounded-full uppercase backdrop-blur-md">
                      ★ Featured
                    </span>
                  )}
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#f7f5f2] group-hover:text-[#c496ff] transition-colors mb-2 line-clamp-1">
                    {project.title}
                  </h3>

                  <p className="text-[#929292] text-xs leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 text-[10px] font-mono text-[#929292] bg-[#18181b] border border-white/5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-white/5 mt-auto">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-mono font-semibold text-[#c496ff] hover:underline flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>DETAILS</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-[#929292] hover:text-[#f7f5f2] bg-[#18181b] border border-white/10 rounded-lg"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-[#c496ff] bg-[#c496ff]/10 border border-[#c496ff]/30 rounded-lg hover:bg-[#c496ff]/20 transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 text-[#929292] font-mono text-xs">
            Belum ada proyek dalam kategori ini.
          </div>
        )}

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
