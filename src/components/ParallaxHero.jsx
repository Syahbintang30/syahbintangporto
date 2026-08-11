import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePortfolioData } from '../context/DataContext';
import { ArrowDown, Camera, Sparkles, ExternalLink, Code2 } from 'lucide-react';

export const ParallaxHero = () => {
  const { profile } = usePortfolioData();
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Parallax offsets for floating scattered cards
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -450]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const y5 = useTransform(scrollYProgress, [0, 1], [0, -280]);
  const y6 = useTransform(scrollYProgress, [0, 1], [0, 320]);

  // Center headline opacity & scale
  const centerOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.2]);
  const centerScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);

  // Floating Photo Frames data (Blank Photo Frames & Highlights for Syah Bintang)
  const floatingCards = [
    {
      id: 1,
      y: y1,
      pos: "top-[12%] left-[4%] sm:left-[8%]",
      size: "w-44 sm:w-64 aspect-[4/5]",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      tagTitle: "Syah Bintang",
      tagDesc: "Software Engineer – IPB University Graduate",
      alignPopover: "-right-8 -bottom-6"
    },
    {
      id: 2,
      y: y2,
      pos: "top-[18%] right-[5%] sm:right-[10%]",
      size: "w-48 sm:w-72 aspect-[16/11]",
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      tagTitle: "System Architecture",
      tagDesc: "Microservices & Distributed Systems",
      alignPopover: "-left-6 -bottom-6"
    },
    {
      id: 3,
      y: y3,
      pos: "top-[48%] left-[2%] sm:left-[6%]",
      size: "w-40 sm:w-60 aspect-square",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tagTitle: "AgroSmart IPB",
      tagDesc: "AI/ML Agriculture Analytics Platform",
      alignPopover: "-right-6 -bottom-6"
    },
    {
      id: 4,
      y: y4,
      pos: "top-[54%] right-[3%] sm:right-[7%]",
      size: "w-44 sm:w-64 aspect-[3/4]",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      tagTitle: "Clean Code",
      tagDesc: "SOLID Design & Test-Driven Dev",
      alignPopover: "-left-8 -bottom-6"
    },
    {
      id: 5,
      y: y5,
      pos: "top-[82%] left-[12%] sm:left-[18%]",
      size: "w-48 sm:w-68 aspect-[16/10]",
      img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      tagTitle: "Fullstack Web",
      tagDesc: "React.js, Node.js & PostgreSQL",
      alignPopover: "-right-6 -top-6"
    },
    {
      id: 6,
      y: y6,
      pos: "top-[86%] right-[12%] sm:right-[16%]",
      size: "w-40 sm:w-56 aspect-[4/5]",
      img: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80",
      tagTitle: "AWS & DevOps",
      tagDesc: "Cloud Native & Containerization",
      alignPopover: "-left-6 -top-6"
    }
  ];

  return (
    <section ref={targetRef} id="home" className="relative h-[220vh] w-full bg-[#1b1b1b] overflow-hidden">
      
      {/* Background Print Grid Pattern like blueprintapps.io */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none -z-10" style={{
        backgroundImage: `linear-gradient(#f7f5f2 1px, transparent 1px), linear-gradient(90deg, #f7f5f2 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }}></div>

      {/* Floating Parallax Cards Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {floatingCards.map((card) => (
          <motion.div
            key={card.id}
            style={{ y: card.y }}
            className={`absolute ${card.pos} ${card.size} pointer-events-auto group cursor-pointer`}
          >
            {/* Image Frame */}
            <div className="w-full h-full rounded-2xl overflow-hidden bg-[#242424] border border-white/10 shadow-2xl relative transition-transform duration-500 group-hover:scale-105">
              <img
                src={card.img}
                alt={card.tagTitle}
                className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b1b1b]/80 via-transparent to-transparent"></div>
              
              {/* Photo Frame Badge Overlay */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#1b1b1b]/80 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#c496ff]">
                FRAME 0{card.id}
              </div>
            </div>

            {/* Glassmorphic Popover Badge (Blueprint Style) */}
            <div className={`absolute ${card.alignPopover} w-52 sm:w-60 p-3.5 rounded-xl bg-[#242424]/90 backdrop-blur-xl border border-white/15 shadow-2xl transition-all duration-300 group-hover:border-[#c496ff]/50`}>
              <span className="text-[11px] font-mono font-bold text-[#a1d8c0] block mb-1">
                {card.tagTitle}
              </span>
              <p className="text-[11px] font-mono text-[#929292] leading-snug">
                {card.tagDesc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Center Fixed Headline & CTA Block */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center z-20 pointer-events-none px-4">
        <motion.div 
          style={{ opacity: centerOpacity, scale: centerScale }}
          className="max-w-4xl text-center pointer-events-auto flex flex-col items-center"
        >
          {/* Blueprint Small Monospace Title */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#242424] border border-white/10 mb-6 shadow-xl">
            <span className="w-2 h-2 rounded-sm bg-[#c496ff]"></span>
            <span className="font-mono text-xs text-[#c496ff] tracking-wider uppercase">
              SOFTWARE ENGINEER • IPB UNIVERSITY GRADUATE
            </span>
          </div>

          {/* Main Giant Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#f7f5f2] tracking-tight leading-[1.08] mb-6">
            Hire Vetted <span className="text-[#c496ff]">Software Engineer</span>
          </h1>

          <p className="text-base sm:text-lg text-[#929292] max-w-xl font-normal leading-relaxed mb-8">
            {profile.bio}
          </p>

          {/* Bottom Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#about"
              className="px-6 py-3.5 text-xs font-mono font-bold uppercase bg-[#f7f5f2] text-[#1b1b1b] hover:bg-[#c496ff] rounded-xl transition-all duration-300 shadow-xl flex items-center gap-2"
            >
              <span>Explore Profile</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 text-xs font-mono font-medium uppercase bg-[#242424]/80 text-[#f7f5f2] hover:text-[#c496ff] border border-white/10 hover:border-[#c496ff]/40 rounded-xl transition-all"
            >
              <span>Hire Talent</span>
            </a>
          </div>

          <div className="mt-12 text-[#929292] font-mono text-[11px] animate-bounce flex items-center gap-2">
            <span>SCROLL TO DISCOVER PARALLAX</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#c496ff]" />
          </div>
        </motion.div>
      </div>

    </section>
  );
};
