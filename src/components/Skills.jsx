import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

const iconMap = {
  Code2: Code2,
  Layout: Layout,
  Server: Server,
  Database: Database,
  Wrench: Wrench,
  Cpu: Cpu,
};

function SkillCard({ category, iconName, skills, index }) {
  const IconComponent = iconMap[iconName] || Code2;
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Subtle 3D tilt
    setTilt({
      rotateX: -(y / rect.height) * 14,
      rotateY: (x / rect.width) * 14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => soundFx.playHover()}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
      className="relative p-7 rounded-2xl glass-panel border border-white/10 hover:border-amber-400/50 transition-colors duration-300 group overflow-hidden flex flex-col justify-between"
    >
      {/* Background glow sheen */}
      <div className="absolute -top-16 -right-16 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl group-hover:bg-amber-400/15 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-300 group-hover:scale-110 group-hover:bg-amber-400/20 transition-all duration-300 shadow-[0_0_15px_rgba(250,204,21,0.15)]">
            <IconComponent size={24} />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 font-semibold">
            0{index + 1}
          </span>
        </div>

        {/* Category Title */}
        <h3 className="font-cinematic text-xl font-bold text-white tracking-wide mb-4 group-hover:text-amber-300 transition-colors uppercase">
          {category}
        </h3>

        {/* Skill Pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-amber-400/40 text-xs font-mono text-slate-300 hover:text-white transition-colors duration-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom status line */}
      <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="text-amber-400/80 flex items-center gap-1">
          <Sparkles size={11} /> Production Ready
        </span>
        <span>{skills.length} Technologies</span>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 bg-transparent text-white overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-32 w-80 h-80 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-32 w-80 h-80 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Cpu size={13} className="text-amber-400" />
            TECHNICAL REPERTOIRE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-cinematic text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase"
          >
            TECHNOLOGY I <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">WORK WITH</span>
          </motion.h2>

          <p className="mt-4 text-slate-400 font-mono text-xs sm:text-sm tracking-widest uppercase max-w-xl">
            A comprehensive suite of languages, frameworks, AI models, and cloud tools.
          </p>

          <div className="h-[2px] w-20 bg-gradient-to-r from-amber-400 to-transparent mt-4" />
        </div>

        {/* 3D Tilt Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.category}
              category={category.category}
              iconName={category.icon}
              skills={category.skills}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
