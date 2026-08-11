import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Code, Server, Layers, Cpu, CheckCircle } from 'lucide-react';

export const StackedCardsSection = () => {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) setActiveStep(0);
    else if (latest < 0.5) setActiveStep(1);
    else if (latest < 0.75) setActiveStep(2);
    else setActiveStep(3);
  });

  const cardsData = [
    {
      step: "01",
      title: "Frontend Engineering",
      subtitle: "MODERN REACT & TYPESCRIPT",
      desc: "Building pixel-perfect, highly dynamic web applications using React.js, Next.js, Tailwind CSS, and Framer Motion with crisp micro-interactions.",
      icon: Code,
      badge: "UI / UX ENGINE",
      stats: ["React 18 / Next.js", "TypeScript ES6+", "Tailwind & Animations"]
    },
    {
      step: "02",
      title: "Backend Development",
      subtitle: "MICROSERVICES & REST APIs",
      desc: "Designing robust, scalable backend services with Node.js, Express, Python FastAPI, JWT authentication, and Swagger OpenAPI documentation.",
      icon: Server,
      badge: "SYSTEM ARCHITECTURE",
      stats: ["Node.js / Express", "Python FastAPI", "REST & OAuth 2.0"]
    },
    {
      step: "03",
      title: "Database Engineering",
      subtitle: "RELATIONAL & NOSQL OPTIMIZATION",
      desc: "Architecting relational & NoSQL databases with PostgreSQL, MySQL, MongoDB, and Redis caching for ultra-fast query execution.",
      icon: Layers,
      badge: "DATA PERSISTENCE",
      stats: ["PostgreSQL & MySQL", "MongoDB & Redis", "Query Optimization"]
    },
    {
      step: "04",
      title: "Software Architecture",
      subtitle: "CLEAN CODE & DEVOPS",
      desc: "Enforcing SOLID design principles, MVC / Clean Architecture, Git version control, Docker containerization, and automated CI/CD builds.",
      icon: Cpu,
      badge: "ENGINEERING PRINCIPLES",
      stats: ["Clean Code & SOLID", "Docker Containers", "Git & CI/CD Pipelines"]
    }
  ];

  return (
    <section ref={containerRef} id="competencies" className="relative h-[320vh] bg-[#141416]">
      {/* Sticky Frame */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-4">
        
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Dynamic Titles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222226] border border-white/10">
              <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
              <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
                WHAT I DO • COMPETENCIES
              </span>
            </div>

            <div className="h-40 relative overflow-hidden">
              {cardsData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ 
                    opacity: activeStep === idx ? 1 : 0, 
                    y: activeStep === idx ? 0 : (activeStep > idx ? -30 : 30) 
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <span className="font-mono text-xs text-[#a1d8c0] tracking-widest block mb-1">
                    STEP {item.step} / 04
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight">
                    {item.title}
                  </h2>
                </motion.div>
              ))}
            </div>

            <div className="h-28 relative overflow-hidden">
              {cardsData.map((item, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeStep === idx ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 text-sm text-[#929292] leading-relaxed"
                >
                  {item.desc}
                </motion.p>
              ))}
            </div>

            {/* Step Indicators */}
            <div className="flex gap-2 pt-4">
              {cardsData.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeStep === idx ? 'w-10 bg-[#c496ff]' : 'w-3 bg-white/10'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Right Column: Stacked Cards Deck */}
          <div className="lg:col-span-7 relative h-[460px] sm:h-[500px] flex items-center justify-center">
            {cardsData.map((card, idx) => {
              const IconComp = card.icon;
              const isPast = idx < activeStep;
              const isActive = idx === activeStep;
              const isFuture = idx > activeStep;

              return (
                <motion.div
                  key={idx}
                  initial={false}
                  animate={{
                    y: isPast ? -400 : (isActive ? 0 : (idx - activeStep) * 24),
                    scale: isActive ? 1 : (isFuture ? 1 - (idx - activeStep) * 0.04 : 0.95),
                    opacity: isPast ? 0 : (isActive ? 1 : 1 - (idx - activeStep) * 0.2),
                    zIndex: cardsData.length - idx
                  }}
                  transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                  className="absolute w-full max-w-lg blueprint-card p-8 rounded-3xl border border-white/15 shadow-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#c496ff]/15 border border-[#c496ff]/30 flex items-center justify-center text-[#c496ff]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#c496ff] bg-[#c496ff]/10 border border-[#c496ff]/30 px-3 py-1 rounded-full uppercase">
                        {card.badge}
                      </span>
                    </div>

                    <span className="font-mono text-xs text-[#a1d8c0] tracking-wider uppercase block mb-1">
                      {card.subtitle}
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#f7f5f2] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <span className="font-mono text-[10px] text-[#929292] uppercase block">CORE TECH HIGHLIGHTS</span>
                    <div className="flex flex-wrap gap-2">
                      {card.stats.map((st, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-[#18181b] border border-white/5 font-mono text-[11px] text-[#f7f5f2] flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-[#a1d8c0]" />
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
