import React from 'react';
import { usePortfolioData } from '../context/DataContext';
import { GraduationCap, Code, Layers, Server, Cpu, CheckCircle } from 'lucide-react';

export const About = () => {
  const { profile } = usePortfolioData();

  const competencies = [
    {
      icon: Code,
      title: "Frontend Engineering",
      desc: "Developing modern, responsive, and intuitive web interfaces using React.js, Next.js, TypeScript, and Tailwind CSS."
    },
    {
      icon: Server,
      title: "Backend Development",
      desc: "Designing robust RESTful APIs & Microservices with Node.js, Express, Python, and JWT authentication."
    },
    {
      icon: Layers,
      title: "Database Management",
      desc: "Managing relational & NoSQL databases (PostgreSQL, MySQL, MongoDB, Redis) with query optimization."
    },
    {
      icon: Cpu,
      title: "Software Architecture",
      desc: "Applying SOLID principles, Clean Code architecture, Git version control workflows, and Docker containerization."
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222226] border border-white/10 mb-3">
            <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
            <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
              ABOUT & BACKGROUND
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Education & <span className="text-[#c496ff]">Core Competencies</span>
          </h2>
          <p className="mt-3 text-[#929292] text-base max-w-2xl mx-auto">
            Combining academic excellence from IPB University with practical modern software engineering expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* IPB Education Card */}
          <div className="lg:col-span-5 blueprint-card p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#c496ff]/15 border border-[#c496ff]/30 flex items-center justify-center text-[#c496ff]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#a1d8c0] uppercase tracking-wider block">FORMAL EDUCATION</span>
                  <h3 className="text-xl font-bold text-[#f7f5f2]">IPB University</h3>
                  <p className="text-sm text-[#929292]">Institut Pertanian Bogor</p>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="p-4 rounded-xl bg-[#18181b] border border-white/5">
                  <div className="text-[11px] font-mono text-[#c496ff] mb-1 uppercase">Degree Program</div>
                  <div className="text-sm font-bold text-[#f7f5f2]">Teknologi Rekayasa Perangkat Lunak (Software Engineering)</div>
                </div>

                <div className="p-4 rounded-xl bg-[#18181b] border border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-mono text-[#929292] uppercase">Status</div>
                    <div className="text-xs font-mono font-bold text-[#a1d8c0]">Fresh Graduate (Ready to Hire)</div>
                  </div>
                  <CheckCircle className="w-4 h-4 text-[#a1d8c0]" />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                Focus of study includes Software Architecture, Web & Mobile Development, Database Systems, Testing, and Agile Software Methodology.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-[#929292]">
              <span>📍 Bogor, Indonesia</span>
              <span>🎓 Akreditasi Unggul</span>
            </div>
          </div>

          {/* Competency Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {competencies.map((comp, idx) => {
              const Icon = comp.icon;
              return (
                <div
                  key={idx}
                  className="blueprint-card p-6 rounded-3xl flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#c496ff]/10 border border-[#c496ff]/20 flex items-center justify-center text-[#c496ff] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#f7f5f2] mb-2">{comp.title}</h3>
                    <p className="text-xs text-[#929292] leading-relaxed">{comp.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
