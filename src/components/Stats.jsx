import React, { useEffect, useRef, useState } from 'react';

const statsData = [
  { number: 25,  suffix: '+', label: 'Projects Completed',  delay: 0,   text: false },
  { number: 100, suffix: '%', label: 'Job Success Score',   delay: 150, text: false },
  { number: null, display: 'Top Rated',     suffix: '', label: 'Upwork Status',        delay: 300, text: true },
  { number: null, display: '2 Disciplines', suffix: '', label: 'Technology + Finance', delay: 450, text: true },
];

// Easing: fast start, smooth slowdown
const easeOutQuad = (t) => t * (2 - t);

const useCountUp = (target, duration, startCounting) => {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!startCounting || target === null) return;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(easeOutQuad(progress) * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [startCounting, target, duration]);

  return count;
};

const StatCard = ({ stat, isVisible }) => {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (isVisible && !started) {
      const t = setTimeout(() => setStarted(true), stat.delay);
      return () => clearTimeout(t);
    }
  }, [isVisible, started, stat.delay]);

  const count = useCountUp(stat.number, 1800, started);

  return (
    <div className="group relative p-8 rounded-2xl bg-card border border-line shadow-lg hover:border-accent-blue/40 transition-all duration-300">
      {/* Hover Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />

      {stat.text ? (
        <p
          className={`font-display text-3xl font-bold tracking-tight text-ink mb-2 transition-all duration-700 ${
            started ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {stat.display}
        </p>
      ) : (
        <p className="font-display text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-ink to-secondary mb-2 tabular-nums">
          {count}<span>{stat.suffix}</span>
        </p>
      )}

      <p className="text-sm font-medium text-mute uppercase tracking-wider">
        {stat.label}
      </p>
    </div>
  );
};

const Stats = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // একবারই animate হবে
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Professional statistics"
      className="relative py-20 border-y border-line bg-surface/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, idx) => (
          <StatCard key={idx} stat={stat} isVisible={isVisible} />
        ))}
      </div>
    </section>
  );
};

export default Stats;

