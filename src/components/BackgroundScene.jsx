import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

export default function BackgroundScene({ isLoaded }) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Mouse Parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      setMouseOffset({ x: x * 20, y: y * 14 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Continuous Page Scroll Parallax
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  
  // Cinematic camera travel: Moves vertically, pans horizontally, and zooms as you scroll through the entire page
  const bgTranslateY = useTransform(smoothProgress, [0, 1], ['0%', '-28%']);
  const bgTranslateX = useTransform(smoothProgress, [0, 0.5, 1], ['0%', '-4%', '3%']);
  const bgScale = useTransform(smoothProgress, [0, 1], [1.06, 1.32]);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden select-none">
      {/* ====================================================
          LAYER 1: MOUNTAIN / WILDERNESS PARALLAX CAMERA
          ==================================================== */}
      <motion.div
        style={{
          y: bgTranslateY,
          x: bgTranslateX,
          scale: bgScale,
        }}
        className="absolute -top-[12%] -left-[8%] w-[116%] h-[145%] will-change-transform"
      >
        <motion.div
          animate={{
            x: mouseOffset.x * -1.2,
            y: mouseOffset.y * -1.2,
          }}
          transition={{ type: 'tween', ease: 'easeOut', duration: 1.2 }}
          className="w-full h-full relative"
        >
          <motion.img
            src="/hero-bg.jpg"
            alt="Cinematic Mountain Wilderness"
            initial={{ scale: 1.15, filter: 'blur(8px)' }}
            animate={isLoaded ? { scale: 1.0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.12] saturate-[1.15]"
          />
        </motion.div>
      </motion.div>

      {/* ====================================================
          LAYER 2: CINEMATIC ATMOSPHERIC OVERLAYS
          ==================================================== */}
      {/* Soft overall dark tint so text pops without hiding the mountain */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      
      {/* Subtle top & bottom edge vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70 pointer-events-none" />
      <div className="absolute inset-0 vignette-overlay opacity-60 pointer-events-none" />

      {/* Atmospheric Light Rays */}
      <div className="light-ray opacity-50 pointer-events-none" />

      {/* Continuous Floating Golden Dust Embers */}
      <ParticleCanvas />

      {/* Interactive Cursor Light Glow */}
      <motion.div
        animate={{
          x: mouseOffset.x * 2.5,
          y: mouseOffset.y * 2.5,
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.9 }}
        className="absolute w-[600px] h-[600px] bg-amber-400/10 rounded-full blur-[140px] top-1/3 left-1/4 pointer-events-none"
      />
    </div>
  );
}
