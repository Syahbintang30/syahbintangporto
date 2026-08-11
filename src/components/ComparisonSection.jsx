import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export const ComparisonSection = () => {
  const comparisonData = [
    {
      feature: "Educational Foundation",
      syah: "Software Engineering Graduate - IPB University",
      others: "Self-taught or generic bootcamp without core CS depth"
    },
    {
      feature: "Architecture & Clean Code",
      syah: "SOLID principles, MVC/Clean Architecture & Refactoring",
      others: "Spaghetti code, tight coupling, and quick patches"
    },
    {
      feature: "Full-Stack Proficiency",
      syah: "React/Next.js UI + Node/Python APIs + SQL/NoSQL DBs",
      others: "Single layer focus (Only frontend or basic styling)"
    },
    {
      feature: "Problem Solving & Analytical Skill",
      syah: "Trained in algorithmic problem solving & data structures",
      others: "Trial-and-error without performance optimization"
    },
    {
      feature: "Tooling & Best Practices",
      syah: "Git workflow, Docker containers, Postman, Swagger docs",
      others: "Manual deployment and untracked code versions"
    },
    {
      feature: "Adaptability & Commitment",
      syah: "Fresh graduate energy, eager to learn & ready to contribute immediately",
      others: "Slow onboard onboarding or stagnant skills"
    }
  ];

  return (
    <section className="py-24 relative bg-[#18181b] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#242424] border border-white/10 mb-3">
            <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
            <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
              WHY HIRE SYAH BINTANG
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
            Comparison <span className="text-[#c496ff]">Matrix</span>
          </h2>
          <p className="mt-3 text-[#929292] text-sm font-mono max-w-xl mx-auto">
            Why bringing Syah Bintang into your software engineering team drives long-term value.
          </p>
        </div>

        {/* Matrix Table Container */}
        <div className="blueprint-card rounded-3xl overflow-hidden shadow-2xl border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              
              {/* Table Header */}
              <thead>
                <tr className="bg-[#242424] border-b border-white/10 font-mono text-xs text-[#929292] uppercase">
                  <th className="p-5 pl-8 w-1/3">ENGINEERING ASPECT</th>
                  <th className="p-5 text-[#c496ff] font-bold w-1/3 bg-[#c496ff]/5">
                    SYAH BINTANG (IPB)
                  </th>
                  <th className="p-5 pr-8 w-1/3 opacity-70">
                    GENERIC CANDIDATES
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-white/5 font-mono text-xs text-[#929292]">
                {comparisonData.map((row, idx) => (
                  <tr 
                    key={idx}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="p-5 pl-8 font-bold text-[#f7f5f2]">
                      {row.feature}
                    </td>

                    <td className="p-5 bg-[#c496ff]/[0.02] text-[#f7f5f2] font-semibold">
                      <div className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded bg-[#c496ff] text-[#1b1b1b] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                          ✓
                        </div>
                        <span>{row.syah}</span>
                      </div>
                    </td>

                    <td className="p-5 pr-8 opacity-60">
                      <div className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded bg-white/10 text-white/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                          ✕
                        </div>
                        <span>{row.others}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
