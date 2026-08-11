import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePortfolioData } from '../context/DataContext';

export const StatsScrollSection = () => {
  const { profile } = usePortfolioData();
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0.1, 0.4], [100, 0]);
  const opacity1 = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  const x2 = useTransform(scrollYProgress, [0.3, 0.6], [100, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  const x3 = useTransform(scrollYProgress, [0.5, 0.8], [100, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);

  const stats = [
    {
      num: "3.80",
      label: "IPK / GPA (Scale 4.00)",
      desc: "Teknologi Rekayasa Perangkat Lunak - IPB University",
      x: x1,
      opacity: opacity1
    },
    {
      num: "10+",
      label: "Production & Academic Projects",
      desc: "Fullstack Web, Microservices, and ML Systems built",
      x: x2,
      opacity: opacity2
    },
    {
      num: "100%",
      label: "Clean Code & SOLID Architecture",
      desc: "Committed to maintainable, scalable engineering standards",
      x: x3,
      opacity: opacity3
    }
  ];

  return (
    <section ref={targetRef} className="py-28 relative bg-[#1b1b1b] border-t border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#242424] border border-white/10">
              <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
              <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
                PROVEN METRICS • OUTCOMES
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
              Engineering <span className="text-[#c496ff]">Track Record</span>
            </h2>

            <p className="text-sm text-[#929292] leading-relaxed">
              Consistently delivering clean, scalable software systems backed by strong academic foundations at IPB University.
            </p>
          </div>

          {/* Right Column Parallax Stats Numbers */}
          <div className="lg:col-span-7 space-y-16">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                style={{ x: stat.x, opacity: stat.opacity }}
                className="blueprint-card p-8 rounded-3xl relative overflow-hidden"
              >
                <span className="text-6xl sm:text-7xl lg:text-8xl font-extrabold font-mono text-[#c496ff] tracking-tight block mb-2">
                  {stat.num}
                </span>

                <h3 className="text-lg font-bold text-[#f7f5f2] mb-1 font-mono uppercase tracking-wider">
                  {stat.label}
                </h3>

                <p className="text-xs font-mono text-[#929292]">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
