import React, { useState } from 'react';
import { usePortfolioData } from '../context/DataContext';
import { ProjectModal } from './ProjectModal';
import { Globe, Github, Eye } from 'lucide-react';

export const Projects = () => {
  const { projects } = usePortfolioData();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Featured <span className="text-[#FACC15]">Projects & Portfolio</span>
          </h2>
          <p className="mt-3 text-[#929292] text-sm font-mono max-w-2xl mx-auto">
            Live production web applications, platforms, and client systems built with modern full-stack architectures.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="blueprint-card rounded-3xl overflow-hidden flex flex-col justify-between group bg-[#18181b] border border-white/10"
            >
              <div>
                {/* Project Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#141416]">
                  <img
                    src={project.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18181b] via-transparent to-transparent opacity-80"></div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#f7f5f2] group-hover:text-[#FACC15] transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="text-[#929292] text-xs leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-[11px] font-mono text-[#a1d8c0] bg-[#141416] border border-white/5 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="px-6 py-4 flex items-center justify-between border-t border-white/10 mt-auto">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-mono font-semibold text-[#FACC15] hover:underline flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>DETAILS</span>
                </button>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FACC15]/10 hover:bg-[#FACC15] text-[#FACC15] hover:text-[#161618] border border-[#FACC15]/30 transition-all text-xs font-semibold"
                    title="Visit Live Website"
                    aria-label="Visit Live Website"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Live Website</span>
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Modal for Detailed Project View */}
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
};
