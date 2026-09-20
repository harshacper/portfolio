import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Layers, Sparkles, CheckCircle2, ChevronRight, X, ArrowUpRight, ShieldCheck, Terminal, Cpu } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProjectModal = (project) => {
    soundFx.playClick();
    setSelectedProject(project);
  };

  const closeModal = () => {
    soundFx.playClick();
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="relative py-32 bg-transparent text-white overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Sparkles size={13} className="text-amber-400" />
            SHOWCASE ARCHITECTURE
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-cinematic text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase"
          >
            SELECTED <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">PROJECTS</span>
          </motion.h2>

          <p className="mt-4 text-slate-400 font-mono text-xs sm:text-sm tracking-widest uppercase max-w-xl">
            Cinematic engineering across Artificial Intelligence, Web Platforms, and Automation.
          </p>

          <div className="h-[2px] w-20 bg-gradient-to-r from-amber-400 to-transparent mt-4" />
        </div>

        {/* Project Showcase List (Movie Trailer Style) */}
        <div className="space-y-24">
          {projects.map((proj, idx) => {
            const isReverse = idx % 2 === 1;

            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                data-cursor="project"
                onClick={() => openProjectModal(proj)}
                onMouseEnter={() => soundFx.playHover()}
                className={`relative rounded-3xl glass-panel-glow border border-white/10 ${proj.borderGlow} transition-all duration-500 overflow-hidden cursor-pointer group`}
              >
                {/* Background ambient gradient glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${proj.accentColor} pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 md:p-12 relative z-10`}>
                  {/* Left Details (7 cols) */}
                  <div className={`lg:col-span-7 flex flex-col justify-between ${isReverse ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div>
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="font-mono text-xs px-3 py-1 rounded-md bg-amber-400/10 border border-amber-400/30 text-amber-300 font-bold uppercase tracking-wider">
                          PROJECT {proj.id}
                        </span>
                        <span className="font-mono text-xs px-3 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 uppercase tracking-wider">
                          {proj.badge}
                        </span>
                        {proj.domain && (
                          <span className="font-mono text-xs text-amber-400 font-semibold underline underline-offset-4 flex items-center gap-1">
                            {proj.domain} <ArrowUpRight size={12} />
                          </span>
                        )}
                      </div>

                      {/* Project Title */}
                      <h3 className="font-cinematic text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-wide uppercase mb-2 group-hover:text-amber-300 transition-colors">
                        {proj.title}
                      </h3>

                      <p className="font-mono text-xs sm:text-sm text-slate-300 tracking-wider mb-6 font-medium">
                        {proj.tagline}
                      </p>

                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans mb-8">
                        {proj.description}
                      </p>

                      {/* Key Features Bullet List */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                        {proj.features.slice(0, 4).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs font-sans text-slate-300">
                            <CheckCircle2 size={14} className="text-amber-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Tags & CTA Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                      <div className="flex flex-wrap gap-2">
                        {proj.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-[11px] font-mono text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            onMouseEnter={() => soundFx.playHover()}
                            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-slate-200 hover:text-white transition-all shadow-md flex items-center justify-center"
                            title="View GitHub Repository"
                          >
                            <Github size={16} />
                          </a>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openProjectModal(proj);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-yellow-300 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-amber-500/30 cursor-pointer"
                        >
                          <span>EXPLORE PROJECT</span>
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Preview Card / Visual Frame (5 cols) */}
                  <div className={`lg:col-span-5 ${isReverse ? 'lg:order-1' : 'lg:order-2'} flex flex-col justify-center`}>
                    <div className="relative rounded-2xl bg-black/70 border border-white/10 p-6 md:p-8 overflow-hidden group-hover:border-amber-400/40 transition-colors shadow-2xl">
                      {/* Terminal-style header */}
                      <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/80" />
                          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                          <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                        <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
                          SYSTEM STATUS // ONLINE
                        </span>
                      </div>

                      {/* Visual Graphic Representation */}
                      <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-400/20 to-yellow-500/5 border border-amber-400/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(250,204,21,0.2)]">
                          <Cpu size={36} className="text-amber-300 animate-pulse-slow" />
                        </div>

                        <div>
                          <div className="font-cinematic text-lg font-bold text-white uppercase tracking-wider">
                            {proj.title}
                          </div>
                          <div className="font-mono text-xs text-amber-400/90 mt-1">
                            {proj.badge}
                          </div>
                        </div>

                        <div className="w-full bg-white/5 rounded-lg p-3 text-left font-mono text-[11px] text-slate-400 space-y-1">
                          <div className="text-slate-300 flex items-center gap-1.5">
                            <span className="text-amber-400">&gt;</span> Architecture: Full-Stack &amp; AI
                          </div>
                          <div className="text-slate-300 flex items-center gap-1.5">
                            <span className="text-amber-400">&gt;</span> Deployment: High Availability
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ====================================================
          INTERACTIVE PROJECT DETAILS MODAL
          ==================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 select-none"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl bg-[#0c0f16] border border-amber-400/30 shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Top Header */}
              <div className="p-6 md:p-8 border-b border-white/10 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs px-3 py-1 rounded bg-amber-400/10 border border-amber-400/30 text-amber-300 font-bold">
                    PROJECT {selectedProject.id}
                  </span>
                  <h3 className="font-cinematic text-2xl font-bold text-white uppercase">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-slate-300 font-sans">
                <div>
                  <h4 className="font-mono text-xs text-amber-400 uppercase tracking-wider mb-1 font-semibold">
                    PROJECT OVERVIEW
                  </h4>
                  <p className="text-base text-slate-200 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Features Deep Dive */}
                <div>
                  <h4 className="font-mono text-xs text-amber-400 uppercase tracking-wider mb-3 font-semibold">
                    COMPLETE FEATURE BREAKDOWN
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feat, fIdx) => (
                      <div key={fIdx} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-200 font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Matrix */}
                <div>
                  <h4 className="font-mono text-xs text-amber-400 uppercase tracking-wider mb-2 font-semibold">
                    TECHNOLOGIES APPLIED
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-amber-400/10 border border-amber-400/20 text-xs font-mono text-amber-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/10 bg-black/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-mono text-slate-400">
                  Developed by <strong className="text-white">Harsha Vardhana J M</strong>
                </span>

                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md"
                    >
                      <Github size={14} />
                      <span>SOURCE CODE</span>
                    </a>
                  )}

                  {selectedProject.liveUrl && selectedProject.liveUrl !== '#' ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-yellow-300 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                    >
                      <span>VISIT LIVE APP</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <button
                      onClick={closeModal}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-yellow-300 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      CLOSE PREVIEW
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
