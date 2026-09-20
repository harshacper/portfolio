import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Cinematic count-up timer 0 to 100%
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            if (onLoadingComplete) onLoadingComplete();
          }, 450);
          return 100;
        }
        // Organic acceleration
        const increment = prev < 60 ? Math.floor(Math.random() * 4) + 2 : Math.floor(Math.random() * 7) + 4;
        return Math.min(100, prev + increment);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100000] bg-[#050608] flex flex-col items-center justify-center text-white select-none overflow-hidden"
        >
          {/* Subtle background radial glow */}
          <div className="absolute w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Monogram / Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-20 h-20 mb-6 rounded-2xl border border-amber-400/30 bg-amber-400/5 backdrop-blur-md flex items-center justify-center shadow-[0_0_35px_rgba(250,204,21,0.15)] relative overflow-hidden"
            >
              <span className="font-cinematic text-4xl font-bold text-amber-300 tracking-wider">H</span>
              <div className="absolute inset-0 bg-gradient-to-t from-amber-400/10 to-transparent pointer-events-none" />
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-cinematic text-3xl md:text-4xl font-extrabold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-amber-300 text-center uppercase"
            >
              HARSHA
            </motion.h1>

            {/* Small Subtitle */}
            <motion.p
              initial={{ opacity: 0, tracking: '0.1em' }}
              animate={{ opacity: 0.8, tracking: '0.4em' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-mono text-xs uppercase text-amber-300/80 mt-2 font-medium"
            >
              DIGITAL PORTFOLIO
            </motion.p>

            {/* Progress Bar & Numeric Counter */}
            <div className="w-48 mt-10">
              <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-2">
                <span className="tracking-widest text-[10px] text-slate-500">INITIALIZING</span>
                <span className="text-amber-400 font-semibold">{progress}%</span>
              </div>
              <div className="h-[2px] w-full bg-slate-800 rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 shadow-[0_0_12px_#facc15]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'linear' }}
                />
              </div>
            </div>
          </div>

          {/* Bottom subtle copyright */}
          <div className="absolute bottom-8 text-[11px] font-mono tracking-widest text-slate-600 uppercase">
            Computer Science • Engineering • AI
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
