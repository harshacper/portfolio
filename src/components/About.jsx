import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Sparkles, Compass, Cpu, Layers, Rocket, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function About() {
  return (
    <section id="about" className="relative py-32 bg-transparent overflow-hidden text-white">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Compass size={13} className="text-amber-400" />
            DISCOVER MY STORY
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-cinematic text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase"
          >
            ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">ME</span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[2px] bg-gradient-to-r from-amber-400 to-transparent mt-4"
          />
        </div>

        {/* Narrative & Quote Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Left Column: Bold Philosophy Statement */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="relative p-8 md:p-10 rounded-2xl glass-panel-glow border border-amber-400/20 overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
              
              <span className="font-mono text-xs text-amber-400 tracking-widest uppercase mb-4 block font-semibold">
                — CORE PHILOSOPHY
              </span>

              <blockquote className="font-cinematic text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight mb-6 tracking-wide">
                "{personalInfo.aboutQuote}"
              </blockquote>

              {/* Education Badge Card */}
              <div className="pt-6 border-t border-white/10 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-300">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-slate-100">
                    {personalInfo.education.degree}
                  </h4>
                  <p className="text-xs text-amber-400 font-mono mt-0.5">
                    {personalInfo.education.branch}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {personalInfo.education.college} • <span className="text-slate-300">{personalInfo.education.year}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Prose & Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col space-y-6 text-slate-300 font-sans text-base md:text-lg leading-relaxed"
          >
            <p className="text-slate-200 font-normal">
              I am a <strong className="text-white font-semibold">Computer Science Engineering student</strong> passionate about software development, web development, artificial intelligence, automation, and building real-world technology projects.
            </p>

            <p>
              I enjoy transforming ideas into modern, useful and visually impressive digital products. I am continuously improving my programming, full-stack development, DSA, database, AI and software engineering skills.
            </p>

            <p>
              My journey includes web development, AI applications, automation, databases, cloud deployment and software engineering. I enjoy taking an idea from a simple concept and turning it into a high-performance working digital product.
            </p>

            {/* Interest Capsules */}
            <div className="pt-4">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400 block mb-3">
                KEY INTERESTS & EXPLORATION:
              </span>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    onMouseEnter={() => soundFx.playHover()}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 text-xs text-slate-300 hover:text-amber-300 transition-all font-mono tracking-wide"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ====================================================
            ANIMATED STATISTICS METRICS AREA
            ==================================================== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {personalInfo.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => soundFx.playHover()}
              className="p-6 md:p-8 rounded-2xl glass-panel border border-white/10 hover:border-amber-400/40 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <span className="font-cinematic text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-500 mb-2 group-hover:scale-105 transition-transform">
                {stat.value}
              </span>

              <h3 className="font-mono text-xs md:text-sm uppercase tracking-wider text-slate-200 font-bold mb-1">
                {stat.label}
              </h3>

              <p className="font-sans text-[11px] md:text-xs text-slate-400">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
