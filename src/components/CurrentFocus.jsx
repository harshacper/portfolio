import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Flame, ArrowUpRight, Cpu } from 'lucide-react';
import { currentlyBuilding } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function CurrentFocus() {
  return (
    <section id="focus" className="relative py-32 bg-transparent text-white overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Activity size={13} className="text-amber-400 animate-pulse" />
            LIVE EXPERIMENTATION
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-cinematic text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase"
          >
            CURRENTLY <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">BUILDING</span>
          </motion.h2>

          <p className="mt-4 text-slate-300 font-cinematic text-lg sm:text-xl tracking-wide italic">
            "Learning. Building. Experimenting."
          </p>

          <div className="h-[2px] w-20 bg-gradient-to-r from-amber-400 to-transparent mt-4" />
        </div>

        {/* Progress Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentlyBuilding.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              onMouseEnter={() => soundFx.playHover()}
              className="p-7 rounded-2xl glass-panel border border-white/10 hover:border-amber-400/50 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-amber-400/10 border border-amber-400/20 text-amber-300 font-bold uppercase tracking-wider">
                    {item.status}
                  </span>
                  <span className="font-mono text-xs text-amber-400 font-bold">
                    {item.progress}%
                  </span>
                </div>

                <h3 className="font-cinematic text-lg sm:text-xl font-bold text-white tracking-wide uppercase mb-2 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed mb-6">
                  {item.details}
                </p>
              </div>

              {/* Progress visual bar */}
              <div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: index * 0.1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 rounded-full shadow-[0_0_10px_#facc15]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
