import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';
import BackgroundScene from './components/BackgroundScene';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import JourneyTimeline from './components/JourneyTimeline';
import Skills from './components/Skills';
import Projects from './components/Projects';
import TechStackWall from './components/TechStackWall';
import CurrentFocus from './components/CurrentFocus';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Top page scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-amber-400/30 selection:text-amber-200">
      {/* Global Parallax Background System - Continuously moves on scroll */}
      <BackgroundScene isLoaded={isLoaded} />

      {/* Film Grain Aesthetic Overlay */}
      <div className="film-grain" />

      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-400 origin-left z-[100] shadow-[0_0_10px_#facc15]"
        style={{ scaleX }}
      />

      {/* Custom High-Tech Magnetic Cursor */}
      <CustomCursor />

      {/* Opening Cinematic Movie Loader */}
      <PageLoader onLoadingComplete={() => setIsLoaded(true)} />

      {/* Dynamic Glass Navigation */}
      <Navbar isLoaded={isLoaded} />

      {/* Main Cinematic Content */}
      <main className="relative z-10">
        <Hero isLoaded={isLoaded} />
        <About />
        <JourneyTimeline />
        <Skills />
        <Projects />
        <TechStackWall />
        <CurrentFocus />
        <Philosophy />
        <Services />
        <Contact />
      </main>

      {/* Cinematic Footer */}
      <Footer />
    </div>
  );
}
