import React from 'react';
import { usePortfolioData } from '../context/DataContext';
import { ExternalLink, ShieldCheck, Calendar, FileText, CheckCircle2 } from 'lucide-react';

export const Certifications = () => {
  const { certifications } = usePortfolioData();

  return (
    <section id="certifications" className="py-20 relative bg-[#141416] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Verified <span className="text-[#FACC15]">Certifications</span>
          </h2>
          <p className="mt-3 text-[#929292] text-sm font-mono max-w-2xl mx-auto">
            National competency certifications and professional credentials accredited by official certification bodies.
          </p>
        </div>

        {/* Certifications Container */}
        <div className="max-w-2xl mx-auto space-y-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="blueprint-card p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col justify-between group bg-[#18181b]"
            >
              <div>
                {/* Top Badge & Verified Indicator */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#a1d8c0]/10 border border-[#a1d8c0]/30 flex items-center justify-center text-[#a1d8c0] flex-shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[#a1d8c0] uppercase tracking-wider font-semibold block">
                      National Competency Certificate
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#f7f5f2] group-hover:text-[#FACC15] transition-colors">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {/* Scheme & Reference Info */}
                <div className="p-4 rounded-2xl bg-[#141416] border border-white/5 space-y-2 mb-6 text-xs font-mono">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[#929292] gap-1">
                    <span>ISSUER</span>
                    <strong className="text-[#f7f5f2] font-semibold">{cert.issuer}</strong>
                  </div>
                  {cert.scheme && (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[#929292] gap-1">
                      <span>SCHEME</span>
                      <strong className="text-[#FACC15]">{cert.scheme}</strong>
                    </div>
                  )}
                  {cert.licenseNo && (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[#929292] gap-1">
                      <span>LICENSE NO.</span>
                      <strong className="text-[#f7f5f2]">{cert.licenseNo}</strong>
                    </div>
                  )}
                  {cert.referenceNo && (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[#929292] gap-1">
                      <span>DOC REF</span>
                      <strong className="text-[#929292]">{cert.referenceNo}</strong>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[#929292] gap-1 pt-1 border-t border-white/5">
                    <span>ISSUED DATE</span>
                    <span className="flex items-center gap-1 text-[#a1d8c0] font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      {cert.date}
                    </span>
                  </div>
                </div>

                {/* Competency Skill Tags */}
                {cert.skills && cert.skills.length > 0 && (
                  <div className="space-y-2 mb-6">
                    <span className="font-mono text-[10px] text-[#929292] uppercase tracking-wider block font-semibold">
                      ASSESSED COMPETENCIES
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 text-[11px] font-mono text-[#f7f5f2] bg-[#141416] border border-white/5 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* View Certificate Document Action */}
              {cert.credentialUrl && (
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#929292] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#FACC15]" />
                    Official Recommendation Letter
                  </span>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FACC15]/10 hover:bg-[#FACC15] text-[#FACC15] hover:text-[#161618] border border-[#FACC15]/30 transition-all font-mono text-xs font-bold"
                  >
                    <span>VIEW DOCUMENT</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}

          {certifications.length === 0 && (
            <div className="text-center py-12 text-[#929292] font-mono text-xs">
              No certifications added yet.
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
