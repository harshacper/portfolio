import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      if (!target) return;

      // Check for project card or specific cursor text
      const projectTarget = target.closest('[data-cursor="project"]');
      if (projectTarget) {
        setCursorText('VIEW PROJECT →');
        setIsHovered(true);
        setIsPointer(true);
        return;
      }

      // Check for interactive elements
      const isInteractive = target.closest('a, button, input, textarea, select, [role="button"], .clickable');
      if (isInteractive) {
        setIsHovered(true);
        setIsPointer(true);
        setCursorText('');
      } else {
        setIsHovered(false);
        setIsPointer(false);
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Glow / Follower */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2 flex items-center justify-center font-mono text-[10px] tracking-wider uppercase font-semibold ${
          cursorText
            ? 'px-3 py-1.5 rounded-full bg-amber-400 text-black shadow-lg shadow-amber-500/50 scale-100'
            : isHovered
            ? 'w-12 h-12 rounded-full border border-amber-400/80 bg-amber-400/10 backdrop-blur-[2px] shadow-[0_0_20px_rgba(250,204,21,0.3)] scale-100'
            : 'w-7 h-7 rounded-full border border-white/30 bg-white/5 scale-100'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      >
        {cursorText}
      </div>

      {/* Tiny Center Dot (when not showing project text) */}
      {!cursorText && (
        <div
          className={`fixed top-0 left-0 pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-75 ${
            isPointer ? 'w-1.5 h-1.5 bg-amber-400' : 'w-1.5 h-1.5 bg-white'
          }`}
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
          }}
        />
      )}
    </>
  );
}
