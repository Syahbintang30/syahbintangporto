import React from 'react';
import { X, Globe, Tag } from 'lucide-react';

export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="blueprint-card w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#929292] hover:text-[#f7f5f2] bg-[#18181b] rounded-full border border-white/10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Category Pill */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 text-xs font-mono font-bold text-[#FACC15] bg-[#FACC15]/15 border border-[#FACC15]/30 rounded-full uppercase">
            {project.category}
          </span>
          {project.featured && (
            <span className="px-3 py-1 text-xs font-mono font-bold text-[#a1d8c0] bg-[#a1d8c0]/15 border border-[#a1d8c0]/30 rounded-full uppercase">
              ★ Featured
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#f7f5f2] mb-4 tracking-tight">
          {project.title}
        </h3>

        {/* Image */}
        {project.image && (
          <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 border border-white/10 relative bg-[#18181b]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Description */}
        <div className="space-y-3 mb-6">
          <h4 className="text-xs font-mono text-[#929292] uppercase tracking-wider">PROJECT OVERVIEW</h4>
          <p className="text-[#f7f5f2] text-sm sm:text-base leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="mb-8">
          <h4 className="text-xs font-mono text-[#929292] uppercase tracking-wider mb-3">TECHNOLOGY STACK</h4>
          <div className="flex flex-wrap gap-2">
            {project.tags?.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs font-mono text-[#FACC15] bg-[#18181b] border border-white/10 rounded-lg flex items-center gap-1.5"
              >
                <Tag className="w-3 h-3 text-[#FACC15]" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blueprint-primary px-6 py-3 text-xs tracking-wider uppercase flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              <span>Visit Live Website</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
