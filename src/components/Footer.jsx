import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUp, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';

export default function Footer() {
  const scrollToTop = () => {
    soundFx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Journey', href: '#journey' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-black/60 backdrop-blur-md text-white pt-20 pb-12 overflow-hidden border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
          {/* Brand Col (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl border border-amber-400/40 bg-amber-400/10 flex items-center justify-center">
                <span className="font-cinematic font-bold text-amber-300 text-xl">H</span>
              </div>
              <div>
                <h3 className="font-cinematic font-black text-xl tracking-[0.2em] uppercase text-white">
                  HARSHA
                </h3>
                <p className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                  DIGITAL JOURNEY
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-sm font-sans max-w-sm leading-relaxed">
              Computer Science Engineer • Full-Stack Developer • AI Enthusiast. Dedicated to crafting cinematic, high-performance web and agentic technologies.
            </p>
          </div>

          {/* Nav Quick Links (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">
              QUICK NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm font-mono">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => soundFx.playHover()}
                  className="text-slate-400 hover:text-amber-300 transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links & Back to Top (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">
              CONNECT & FOLLOW
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/harshacper"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 flex items-center justify-center text-slate-300 hover:text-amber-300 transition-all shadow-md"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/harsha-vardhana-j-m-194a9334a"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 flex items-center justify-center text-slate-300 hover:text-amber-300 transition-all shadow-md"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="mailto:harshasubhash123@gmail.com"
                onMouseEnter={() => soundFx.playHover()}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 flex items-center justify-center text-slate-300 hover:text-amber-300 transition-all shadow-md"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              onMouseEnter={() => soundFx.playHover()}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <ArrowUp size={14} />
              <span>RETURN TO TOP</span>
            </button>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
          <div>
            © 2026 <span className="text-slate-300 font-semibold">{personalInfo.name}</span>. All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span>Built with curiosity &amp; code.</span>
            <Sparkles size={13} className="text-amber-400" />
          </div>
        </div>
      </div>
    </footer>
  );
}
