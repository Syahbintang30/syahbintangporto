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

  const x1 = useTransform(scrollYProgress, [0.1, 0.4], [80, 0]);
  const opacity1 = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  const x2 = useTransform(scrollYProgress, [0.3, 0.6], [80, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);

  const x3 = useTransform(scrollYProgress, [0.5, 0.8], [80, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);

  const stats = [
    {
      num: "3.80",
      label: "GPA (Out of 4.00)",
      desc: "Software Engineering Degree — IPB University",
      x: x1,
      opacity: opacity1
    },
    {
      num: "10+",
      label: "Web Apps & Production Systems",
      desc: "Fullstack Web, Microservices APIs & Analytics Dashboards",
      x: x2,
      opacity: opacity2
    },
    {
      num: "4+",
      label: "Industry Competency Certifications",
      desc: "Dicoding Expert, AWS Cloud, Google IT Automation",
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
            <span className="font-mono text-xs text-[#c496ff] tracking-widest uppercase block mb-2 font-bold">// 05. TRACK RECORD & METRICS</span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
              Academic & <span className="text-[#c496ff]">Engineering Record</span>
            </h2>

            <p className="text-sm text-[#929292] leading-relaxed">
              Synthesizing rigorous computer science foundations at IPB University with hands-on experience delivering modern web applications.
            </p>
          </div>

          {/* Right Column Parallax Stats Numbers */}
          <div className="lg:col-span-7 space-y-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                style={{ x: stat.x, opacity: stat.opacity }}
                className="blueprint-card p-8 rounded-3xl relative overflow-hidden border border-white/10 hover:border-[#c496ff]/40 transition-all duration-300"
              >
                <span className="text-5xl sm:text-6xl lg:text-7xl font-extrabold font-mono text-[#c496ff] tracking-tight block mb-2">
                  {stat.num}
                </span>

                <h3 className="text-base sm:text-lg font-bold text-[#f7f5f2] mb-1 font-mono uppercase tracking-wider">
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

