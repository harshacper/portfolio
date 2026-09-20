import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hammer, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { whatIBuild } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-transparent text-white overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Hammer size={13} className="text-amber-400" />
            ENGINEERING CAPABILITIES
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cinematic text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase"
          >
            WHAT I <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">BUILD</span>
          </motion.h2>

          <p className="mt-4 text-slate-400 font-mono text-xs sm:text-sm tracking-widest uppercase max-w-xl">
            From visionary prototypes to high-scale digital solutions.
          </p>

          <div className="h-[2px] w-20 bg-gradient-to-r from-amber-400 to-transparent mt-4" />
        </div>

        {/* 8 Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whatIBuild.map((service, index) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              onMouseEnter={() => soundFx.playHover()}
              className="p-7 rounded-2xl glass-panel border border-white/10 hover:border-amber-400/50 transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1.5 shadow-lg hover:shadow-amber-500/10"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-sm font-bold text-amber-400">
                    {service.num}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-amber-400/40 group-hover:bg-amber-400 transition-colors shadow-[0_0_8px_#facc15]" />
                </div>

                <h3 className="font-cinematic text-lg font-bold text-white tracking-wide uppercase mb-3 group-hover:text-amber-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between text-xs font-mono text-slate-500 group-hover:text-amber-400 transition-colors">
                <span>PRODUCTION READY</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
