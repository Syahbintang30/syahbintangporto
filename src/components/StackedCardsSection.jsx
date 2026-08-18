import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { 
  Layout, 
  Server, 
  Database, 
  Cpu, 
  CheckCircle2 
} from 'lucide-react';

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
      title: "Frontend Engineering",
      category: "Frontend",
      subtitle: "Modern React & Responsive UI",
      leftSummary: "Developing fast, accessible, and intuitive user interfaces using React, Next.js, TypeScript, and modern CSS frameworks.",
      icon: Layout,
      deliverables: [
        { label: "Component Architecture", desc: "Modular, reusable React functional components and clean state management" },
        { label: "Responsive Layouts", desc: "Mobile-first, pixel-perfect designs optimized for all screen sizes" },
        { label: "Performance & UX", desc: "Fast render times, smooth micro-interactions, and high Core Web Vitals" }
      ],
      tools: ["React 18", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
    },
    {
      title: "Backend & API Development",
      category: "Backend",
      subtitle: "Laravel, Node.js & RESTful APIs",
      leftSummary: "Designing scalable backend architectures with Laravel, PHP, Node.js, Express, database ORM, authentication, and caching layers.",
      icon: Server,
      deliverables: [
        { label: "RESTful API Architecture", desc: "Modular route handlers, OpenAPI specifications, and clean middleware" },
        { label: "Authentication & Security", desc: "Secure stateless JWT auth, role-based access control, and password hashing" },
        { label: "Validation & Error Handling", desc: "Strict payload validation, automated validation, and centralized error logging" }
      ],
      tools: ["Laravel", "PHP", "Node.js", "Express.js", "REST APIs", "Redis"]
    },
    {
      title: "Database Management",
      category: "Database",
      subtitle: "Relational & NoSQL Systems",
      leftSummary: "Structuring normalized database schemas, writing efficient queries, and ensuring reliable data persistence and caching.",
      icon: Database,
      deliverables: [
        { label: "Schema Design & Modeling", desc: "Normalized relational schemas with clear entity relationships" },
        { label: "Query Optimization", desc: "Strategic indexing, connection pooling, and low-latency queries" },
        { label: "In-Memory Caching", desc: "Redis caching for high-throughput reads and rate limiting" }
      ],
      tools: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma ORM"]
    },
    {
      title: "DevOps & Deployment",
      category: "DevOps",
      subtitle: "Containerization & Continuous Delivery",
      leftSummary: "Streamlining deployment workflows with Docker containerization, version control best practices, and reliable hosting.",
      icon: Cpu,
      deliverables: [
        { label: "Docker Containers", desc: "Lightweight, reproducible container environments for development and production" },
        { label: "CI/CD Workflows", desc: "Automated testing, linting, and continuous deployment pipelines" },
        { label: "Cloud & Production Hosting", desc: "Production deployments on Linux VPS, Vercel, and cloud platforms" }
      ],
      tools: ["Docker", "Git / GitHub", "Linux / Nginx", "Vercel", "AWS"]
    }
  ];

  return (
    <section ref={containerRef} id="competencies" className="relative h-[300vh] bg-[#141416]">
      {/* Sticky Frame */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Overview Info */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f7f5f2] tracking-tight leading-tight">
              Core Capabilities
            </h2>

            <div className="min-h-[140px] flex flex-col justify-center">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-3"
              >
                <div className="text-sm font-semibold text-[#FACC15]">
                  {cardsData[activeStep].subtitle}
                </div>

                <h3 className="text-2xl font-bold text-[#f7f5f2]">
                  {cardsData[activeStep].title}
                </h3>

                <p className="text-sm text-[#9fa0a6] leading-relaxed">
                  {cardsData[activeStep].leftSummary}
                </p>
              </motion.div>
            </div>

            {/* Step Progress Indicators */}
            <div className="flex gap-2 pt-2">
              {cardsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (containerRef.current) {
                      const targetY = containerRef.current.offsetTop + (idx / 4) * containerRef.current.offsetHeight;
                      window.scrollTo({ top: targetY, behavior: 'smooth' });
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeStep === idx ? 'w-10 bg-[#FACC15]' : 'w-3 bg-white/10 hover:bg-white/20'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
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
                    y: isPast ? -400 : (isActive ? 0 : (idx - activeStep) * 22),
                    scale: isActive ? 1 : (isFuture ? 1 - (idx - activeStep) * 0.04 : 0.94),
                    opacity: isPast ? 0 : (isActive ? 1 : 1 - (idx - activeStep) * 0.25),
                    zIndex: cardsData.length - idx
                  }}
                  transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  className="absolute w-full max-w-lg blueprint-card p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl flex flex-col justify-between bg-[#1c1c20]"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/30 flex items-center justify-center text-[#FACC15]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-[#a1d8c0] bg-[#a1d8c0]/10 border border-[#a1d8c0]/30 px-3 py-1 rounded-full">
                        {card.category}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-[#f7f5f2] mb-4">
                      {card.title}
                    </h4>

                    {/* Key Points */}
                    <div className="space-y-3 mb-6">
                      {card.deliverables.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-left">
                          <CheckCircle2 className="w-4 h-4 text-[#a1d8c0] flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs font-semibold text-[#f7f5f2]">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-[#929292] leading-snug">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tooling Tags */}
                  <div className="pt-4 border-t border-white/10 text-left">
                    <div className="flex flex-wrap gap-1.5">
                      {card.tools.map((tool, i) => (
                        <span 
                          key={i} 
                          className="px-2.5 py-1 rounded-md bg-[#141416] border border-white/5 font-mono text-[11px] text-[#FACC15]"
                        >
                          {tool}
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
