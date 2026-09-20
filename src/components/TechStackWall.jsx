import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layers, Terminal, Sparkles } from 'lucide-react';
import { techStackLogos } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function TechStackWall() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      setMousePos({
        x: (e.clientX - innerWidth / 2) / (innerWidth / 2),
        y: (e.clientY - innerHeight / 2) / (innerHeight / 2),
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative py-28 bg-transparent text-white overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Layers size={13} className="text-amber-400" />
            ECOSYSTEM MATRIX
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cinematic text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight uppercase"
          >
            TECH <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-500">STACK MATRIX</span>
          </motion.h2>

          <p className="mt-3 text-slate-400 font-mono text-xs tracking-widest uppercase">
            Modern tools engineered for scalability, speed, and intelligence.
          </p>
        </div>

        {/* Floating Interactive Matrix */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-5xl mx-auto">
          {techStackLogos.map((tech, i) => {
            const depthFactor = (i % 5) + 1;
            const xOffset = mousePos.x * depthFactor * 4;
            const yOffset = mousePos.y * depthFactor * 4;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.025 }}
                animate={{
                  x: xOffset,
                  y: yOffset,
                }}
                onMouseEnter={() => soundFx.playHover()}
                className="px-5 py-3 rounded-2xl glass-panel border border-white/10 hover:border-amber-400/60 hover:bg-amber-400/10 transition-all duration-300 group cursor-default flex items-center gap-3 shadow-lg hover:shadow-amber-500/15"
              >
                <div
                  className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_currentColor]"
                  style={{ backgroundColor: tech.color, color: tech.color }}
                />
                <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-slate-200 group-hover:text-white transition-colors">
                  {tech.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 group-hover:text-amber-300/80 transition-colors">
                  {tech.category}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
