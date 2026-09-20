import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ChevronRight, Terminal, Cpu, Code } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function Hero({ isLoaded }) {
  // Scroll Parallax for hero text content
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, 140]);
  const opacity = useTransform(scrollY, [0, 480], [1, 0]);

  // Letters of the name
  const nameLetters = personalInfo.name.split('');

  const handleScrollTo = (id) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center select-none pt-20 pb-16 overflow-hidden"
    >
      {/* ====================================================
          HERO CONTENT CONTAINER & SINGLE-LINE TYPOGRAPHY
          ==================================================== */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-12 text-center flex flex-col items-center justify-center"
      >
        {/* Intro Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-black/50 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(250,204,21,0.15)]"
        >
          <Sparkles size={14} className="text-amber-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-amber-200/95 font-medium">
            HELLO, I'M
          </span>
        </motion.div>

        {/* Master Name Reveal - Strictly ONE LINE on all screens */}
        <div className="w-full flex justify-center items-center overflow-hidden mb-6">
          <h1 className="font-cinematic font-black tracking-wider text-white uppercase drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)] whitespace-nowrap flex flex-nowrap justify-center items-center text-[clamp(1.45rem,4.4vw,5.5rem)] leading-none select-none">
            {nameLetters.map((char, index) => (
              <motion.span
                key={index}
                initial={{ y: 70, opacity: 0, rotateX: 60 }}
                animate={isLoaded ? { y: 0, opacity: 1, rotateX: 0 } : {}}
                transition={{
                  duration: 0.85,
                  delay: 0.4 + index * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  char === ' '
                    ? 'w-2 sm:w-3 md:w-5 inline-block'
                    : 'inline-block transition-transform hover:text-amber-300 hover:scale-105 duration-200'
                }
              >
                {char}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Dynamic Role Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-6 max-w-3xl"
        >
          <span className="px-3.5 py-1.5 rounded-lg bg-black/40 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs font-mono text-slate-200 tracking-wider flex items-center gap-1.5 shadow-md">
            <Code size={13} className="text-amber-400" />
            COMPUTER SCIENCE ENGINEER
          </span>
          <span className="text-amber-400/60 hidden sm:inline">•</span>
          <span className="px-3.5 py-1.5 rounded-lg bg-black/40 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs font-mono text-slate-200 tracking-wider flex items-center gap-1.5 shadow-md">
            <Terminal size={13} className="text-cyan-400" />
            FULL-STACK DEVELOPER
          </span>
          <span className="text-amber-400/60 hidden sm:inline">•</span>
          <span className="px-3.5 py-1.5 rounded-lg bg-black/40 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs font-mono text-slate-200 tracking-wider flex items-center gap-1.5 shadow-md">
            <Cpu size={13} className="text-emerald-400" />
            AI ENTHUSIAST
          </span>
        </motion.div>

        {/* Narrative Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-slate-200 text-sm sm:text-base md:text-xl max-w-2xl font-normal leading-relaxed mb-10 font-sans tracking-wide text-balance drop-shadow-md"
        >
          "I build modern web applications, intelligent AI-powered systems, and digital experiences that turn ideas into reality."
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => handleScrollTo('journey')}
            onMouseEnter={() => soundFx.playHover()}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-mono font-bold text-xs md:text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_30px_rgba(250,204,21,0.35)] hover:shadow-[0_0_45px_rgba(250,204,21,0.55)] flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>EXPLORE MY JOURNEY</span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => handleScrollTo('projects')}
            onMouseEnter={() => soundFx.playHover()}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-black/50 hover:bg-white/10 border border-white/20 hover:border-amber-400/60 text-white hover:text-amber-300 font-mono font-semibold text-xs md:text-sm tracking-widest uppercase backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xl"
          >
            <span>VIEW PROJECTS</span>
          </button>
        </motion.div>
      </motion.div>

      {/* ====================================================
          BOTTOM SCROLL INDICATOR
          ==================================================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.7, duration: 1 }}
        onClick={() => handleScrollTo('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group select-none"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-slate-400 group-hover:text-amber-300 transition-colors">
          SCROLL TO EXPLORE
        </span>
        <div className="w-5 h-9 rounded-full border border-white/30 group-hover:border-amber-400/80 flex items-start justify-center p-1.5 transition-colors bg-black/30 backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#facc15]"
          />
        </div>
      </motion.div>
    </section>
  );
}
