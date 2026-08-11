import React from 'react';
import { usePortfolioData } from '../context/DataContext';
import { Award, ExternalLink, ShieldCheck, Calendar } from 'lucide-react';

export const Certifications = () => {
  const { certifications } = usePortfolioData();

  return (
    <section id="certifications" className="py-20 relative bg-[#141416] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222226] border border-white/10 mb-3">
            <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
            <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
              CREDENTIALS & CERTIFICATIONS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Verified <span className="text-[#c496ff]">Certifications</span>
          </h2>
          <p className="mt-3 text-[#929292] text-base max-w-2xl mx-auto">
            Professional certifications from recognized tech academies and cloud providers.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="blueprint-card p-6 rounded-3xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#a1d8c0]/10 border border-[#a1d8c0]/30 flex items-center justify-center text-[#a1d8c0] flex-shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-[#a1d8c0] uppercase tracking-wider block">VERIFIED CERTIFICATE</span>
                      <h3 className="text-base font-bold text-[#f7f5f2] group-hover:text-[#c496ff] transition-colors line-clamp-1">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-6 font-mono text-xs text-[#929292]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#c496ff]">{cert.issuer}</span>
                    <span className="flex items-center gap-1 text-[#929292]">
                      <Calendar className="w-3.5 h-3.5 text-[#a1d8c0]" />
                      {cert.date}
                    </span>
                  </div>
                </div>

                {/* Skills tags */}
                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 text-[10px] font-mono text-[#929292] bg-[#18181b] border border-white/5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Credential Link */}
              {cert.credentialUrl && (
                <div className="pt-4 border-t border-white/5 flex justify-end">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#c496ff] hover:underline"
                  >
                    <span>VERIFY CREDENTIAL</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {certifications.length === 0 && (
          <div className="text-center py-12 text-[#929292] font-mono text-xs">
            Belum ada sertifikasi yang ditambahkan.
          </div>
        )}

      </div>
    </section>
  );
};
