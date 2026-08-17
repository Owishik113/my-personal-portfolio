import React, { useEffect } from 'react';

const BackgroundEffects = () => {
  useEffect(() => {
    const cursor = document.getElementById('cursorGlow');
    const onMouseMove = (e) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        if (!cursor.classList.contains('active')) cursor.classList.add('active');
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    
    const grid = document.querySelector('.bg-grid');
    const aurora = document.querySelector('.aurora-bg');

    const onScroll = () => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const scrolled = window.scrollY;
        if (grid) grid.style.transform = `translateY(${scrolled * 0.15}px)`;
        if (aurora) aurora.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-blob aurora-1"></div>
        <div className="aurora-blob aurora-2"></div>
        <div className="aurora-blob aurora-3"></div>
      </div>
      <div className="noise-overlay" aria-hidden="true"></div>
      <div className="bg-grid" aria-hidden="true"></div>
      <div id="cursorGlow" className="cursor-glow" aria-hidden="true"></div>
    </>
  );
};

export default BackgroundEffects;
