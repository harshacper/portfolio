import React from 'react';
import { motion } from 'framer-motion';
import { Milestone, Sparkles, ChevronDown, CheckCircle } from 'lucide-react';
import { journeyTimeline } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function JourneyTimeline() {
  return (
    <section id="journey" className="relative py-32 bg-transparent text-white overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Milestone size={13} className="text-amber-400" />
            THE EVOLUTION
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-cinematic text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase"
          >
            MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">JOURNEY</span>
          </motion.h2>

          <p className="mt-4 text-slate-400 font-mono text-xs sm:text-sm tracking-widest uppercase max-w-lg">
            From foundational logic to intelligent agentic architectures.
          </p>

          <div className="h-[2px] w-20 bg-gradient-to-r from-amber-400 to-transparent mt-4" />
        </div>

        {/* Timeline Track & Cards */}
        <div className="relative">
          {/* Glowing central vertical connecting line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-amber-400/80 via-yellow-400/40 to-amber-400/10 shadow-[0_0_12px_rgba(250,204,21,0.3)]" />

          <div className="space-y-16">
            {journeyTimeline.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } gap-8 md:gap-0`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 z-20 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.25 }}
                      onMouseEnter={() => soundFx.playHover()}
                      className="w-10 h-10 rounded-full border-2 border-amber-400 bg-[#07090e] shadow-[0_0_20px_#facc15] flex items-center justify-center cursor-pointer"
                    >
                      <span className="font-mono text-xs font-bold text-amber-300">{item.step}</span>
                    </motion.div>
                  </div>

                  {/* Content Container (half width on desktop) */}
                  <div className="w-full pl-12 md:pl-0 md:w-1/2 md:px-10">
                    <div
                      onMouseEnter={() => soundFx.playHover()}
                      className={`p-6 md:p-8 rounded-2xl glass-panel-glow border border-white/10 hover:border-amber-400/50 transition-all duration-300 group ${
                        isEven ? 'md:text-left' : 'md:text-right'
                      }`}
                    >
                      {/* Subtitle & Step */}
                      <div className={`flex items-center gap-2 mb-2 ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                        <span className="font-mono text-xs uppercase tracking-widest text-amber-400 font-semibold">
                          MILESTONE {item.step}
                        </span>
                      </div>

                      {/* Main Title */}
                      <h3 className="font-cinematic text-xl sm:text-2xl font-black text-white tracking-wider mb-1 group-hover:text-amber-300 transition-colors uppercase">
                        {item.title}
                      </h3>

                      <h4 className="font-mono text-xs text-slate-400 tracking-wider mb-4 font-medium">
                        {item.sub}
                      </h4>

                      <p className="text-slate-300 text-sm leading-relaxed font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Empty side for symmetry */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
