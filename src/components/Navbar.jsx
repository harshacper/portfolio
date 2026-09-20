import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX, Sparkles, ArrowRight } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

export default function Navbar({ isLoaded }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#about' },
    { name: 'JOURNEY', href: '#journey' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'FOCUS', href: '#focus' },
    { name: 'CONTACT', href: '#contact' }
  ];

  const toggleSound = () => {
    const state = soundFx.toggle();
    setSoundEnabled(state);
  };

  const handleLinkClick = (href) => {
    soundFx.playClick();
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={isLoaded ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3.5 bg-[#07090e]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/40'
            : 'py-5 bg-gradient-to-b from-black/60 via-black/20 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo / Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-xl border border-amber-400/30 bg-amber-400/10 flex items-center justify-center group-hover:border-amber-400/80 group-hover:bg-amber-400/20 transition-all duration-300 shadow-[0_0_15px_rgba(250,204,21,0.15)]">
              <span className="font-cinematic font-bold text-amber-300 text-lg group-hover:scale-110 transition-transform">H</span>
            </div>
            <div className="flex flex-col">
              <span className="font-cinematic font-bold text-sm tracking-[0.2em] text-white group-hover:text-amber-300 transition-colors uppercase">
                HARSHA
              </span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-slate-400 group-hover:text-slate-200 transition-colors uppercase">
                DIGITAL JOURNEY
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className="font-mono text-xs tracking-[0.18em] text-slate-300 hover:text-amber-300 transition-colors relative py-1 group uppercase font-medium"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-amber-400 to-yellow-300 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action Tools: Sound FX Toggle & Contact CTA */}
          <div className="hidden md:flex items-center gap-4">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              onMouseEnter={() => soundFx.playHover()}
              title={soundEnabled ? 'Disable UI Sound Effects' : 'Enable UI Sound Effects'}
              className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-amber-400/40 text-slate-300 hover:text-amber-300 transition-all text-xs flex items-center gap-1.5"
            >
              {soundEnabled ? <Volume2 size={16} className="text-amber-400" /> : <VolumeX size={16} />}
              <span className="font-mono text-[10px] uppercase tracking-wider">{soundEnabled ? 'SFX ON' : 'SFX'}</span>
            </button>

            {/* Quick Contact Button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              onMouseEnter={() => soundFx.playHover()}
              className="px-4 py-2 rounded-lg border border-amber-400/40 bg-amber-400/10 hover:bg-amber-400 hover:text-black text-amber-300 font-mono text-xs tracking-wider transition-all duration-300 font-semibold shadow-[0_0_15px_rgba(250,204,21,0.15)] flex items-center gap-2"
            >
              <span>CONNECT</span>
              <ArrowRight size={13} />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleSound}
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300"
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 size={16} className="text-amber-400" /> : <VolumeX size={16} />}
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-white hover:text-amber-300 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-40 bg-[#07090e]/95 flex flex-col justify-center px-8 md:hidden"
          >
            <div className="flex flex-col space-y-6">
              <div className="text-xs font-mono tracking-widest text-amber-400/70 mb-2">
                — NAVIGATION MENU
              </div>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.07, duration: 0.4 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-cinematic text-2xl font-bold tracking-wider text-slate-200 hover:text-amber-300 transition-colors flex items-center justify-between border-b border-white/5 pb-3"
                >
                  <span>{link.name}</span>
                  <span className="font-mono text-xs text-slate-500 font-normal">0{idx + 1}</span>
                </motion.a>
              ))}

              <div className="pt-6 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#contact');
                  }}
                  className="w-full py-3.5 text-center rounded-xl bg-amber-400 text-black font-mono text-sm tracking-wider font-bold shadow-lg shadow-amber-500/20"
                >
                  LET'S CONNECT
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
