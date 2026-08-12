import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Terminal, GitBranch, CheckCircle2, Code2, Layers, Cpu } from 'lucide-react';

export const ComparisonSection = () => {
  const principlesData = [
    {
      icon: ShieldCheck,
      badge: "ARCHITECTURE",
      title: "Clean Code & SOLID Principles",
      subtitle: "Maintainable & Modular Codebases",
      desc: "Writing structured code with strict adherence to SOLID principles, separation of concerns, and regular refactoring for long-term scalability.",
      tags: ["SOLID Principles", "Clean Architecture", "Modular Design", "DRY & KISS"]
    },
    {
      icon: Zap,
      badge: "PERFORMANCE",
      title: "Performance & Optimization First",
      subtitle: "Ultra-Fast Execution & Efficient Caching",
      desc: "Ensuring fast application load times and efficient query execution via database indexing, UI memoization, bundle optimization, and Redis caching.",
      tags: ["Query Tuning", "Redis Caching", "Bundle Minimization", "Core Web Vitals"]
    },
    {
      icon: Terminal,
      badge: "INTEGRATION",
      title: "Type Safety & Robust REST APIs",
      subtitle: "Scalable API & Database Contracts",
      desc: "Architecting high-performance RESTful APIs and microservices with strict schema validation, Swagger OpenAPI documentation, and JWT/OAuth2 security.",
      tags: ["REST / OpenAPI", "TypeScript", "PostgreSQL & Redis", "JWT Authentication"]
    },
    {
      icon: GitBranch,
      badge: "WORKFLOW",
      title: "DevOps & Modern Tooling",
      subtitle: "Containerization & Continuous Integration",
      desc: "Utilizing Docker containerization for dev/prod environment consistency, structured Git workflows, and automated continuous integration.",
      tags: ["Docker Containers", "Git Branching Strategy", "Automated Testing", "CI/CD Pipelines"]
    }
  ];

  return (
    <section className="py-24 relative bg-[#18181b] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-[#c496ff] tracking-widest uppercase block mb-2 font-bold">// 02. ENGINEERING DISCIPLINE & STANDARDS</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Engineering & <span className="text-[#c496ff]">Core Standards</span>
          </h2>
          <p className="mt-3 text-[#929292] text-sm font-mono max-w-xl mx-auto leading-relaxed">
            Methodologies and quality benchmarks enforced across all software projects.
          </p>
        </div>

        {/* 2x2 Engineering Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principlesData.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="blueprint-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between group hover:border-[#c496ff]/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#c496ff]/10 border border-[#c496ff]/25 flex items-center justify-center text-[#c496ff] group-hover:scale-105 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[10px] font-bold text-[#a1d8c0] bg-[#a1d8c0]/10 border border-[#a1d8c0]/20 px-3 py-1 rounded-full uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-[#c496ff] block mb-1">
                    {item.subtitle}
                  </span>

                  <h3 className="text-xl font-bold text-[#f7f5f2] mb-3 group-hover:text-[#c496ff] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-[#161618] border border-white/5 font-mono text-[11px] text-[#f7f5f2] flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#a1d8c0]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

