import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Quote } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Philosophy() {
  const words = personalInfo.philosophy.split(' ');

  return (
    <section className="relative py-36 bg-transparent text-white overflow-hidden select-none">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-amber-500/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-[0_0_25px_rgba(250,204,21,0.2)]"
        >
          <Quote size={28} />
        </motion.div>

        <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-400/90 font-bold block mb-6">
          — PERSONAL CREED —
        </span>

        {/* Cinematic Kinetic Staggered Words */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 font-cinematic text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.8,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={
                word.toLowerCase().includes('reality') || word.toLowerCase().includes('code')
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 underline decoration-amber-400/40 underline-offset-8'
                  : 'text-slate-100 hover:text-amber-200 transition-colors'
              }
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-10 text-slate-400 font-mono text-xs sm:text-sm tracking-widest uppercase"
        >
          HARSHA VARDHANA J M • CITY ENGINEERING COLLEGE
        </motion.p>
      </div>
    </section>
  );
}
