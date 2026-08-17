import React, { useState, useEffect, useRef } from 'react';

const TYPEWRITER_TEXT = "I'm Owishik Biswas, a technology and business professional combining computer science, digital execution, AI project experience, and financial insight to create meaningful digital outcomes.";

const useTypewriter = (text, typingSpeed = 38, pauseDuration = 10000) => {
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState('typing'); // 'typing' | 'pausing'

  useEffect(() => {
    let index = 0;
    let timeoutId;

    const runTyping = () => {
      if (index < text.length) {
        setDisplayed(text.slice(0, index + 1));
        index += 1;
        timeoutId = setTimeout(runTyping, typingSpeed);
      } else {
        setPhase('pausing');
        timeoutId = setTimeout(() => {
          index = 0;
          setDisplayed('');
          setPhase('typing');
          timeoutId = setTimeout(runTyping, typingSpeed);
        }, pauseDuration);
      }
    };

    timeoutId = setTimeout(runTyping, typingSpeed);

    return () => clearTimeout(timeoutId);
  }, [text, typingSpeed, pauseDuration]);

  return { displayed, phase };
};

const techBadges = [
  { name: 'UI/UX Design',              color: 'text-accent-cyan',   bg: 'bg-accent-cyan/10',   border: 'border-accent-cyan/20',   position: '-top-6 -right-6',       delay: '0s'    },
  { name: 'Virtual Assistant',         color: 'text-red-400',       bg: 'bg-red-400/10',       border: 'border-red-400/20',       position: 'top-1/4 -left-10',      delay: '0.3s'  },
  { name: 'Financial Analysis',        color: 'text-yellow-400',    bg: 'bg-yellow-400/10',    border: 'border-yellow-400/20',    position: 'bottom-1/4 -right-10',  delay: '0.6s'  },
  { name: 'SEO & Business Dev',        color: 'text-green-400',     bg: 'bg-green-400/10',     border: 'border-green-400/20',     position: '-bottom-6 left-6',      delay: '0.9s'  },
  { name: 'AI Agent & Automation',     color: 'text-accent-violet', bg: 'bg-accent-violet/10', border: 'border-accent-violet/20', position: '-top-6 left-8',         delay: '1.2s'  },
];

const Hero = () => {
  const { displayed, phase } = useTypewriter(TYPEWRITER_TEXT, 38, 10000);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-32">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none" aria-hidden="true"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-violet/10 rounded-full blur-[100px] pointer-events-none" aria-hidden="true"></div>

      <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-12 items-center">

        {/* Left Column: Content */}
        <div className="flex flex-col items-start z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-line mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wider text-secondary uppercase">Available for opportunities</span>
          </div>

          <h1 className="font-serif-display font-black tracking-tight text-4xl sm:text-5xl lg:text-[4rem] leading-[1.12] text-ink mb-6">
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-violet italic">Digital Products</span> That Move Business Forward.
          </h1>

          <p className="text-lg text-secondary max-w-xl leading-relaxed mb-10 min-h-[6rem]">
            {displayed}
            <span
              className={`inline-block w-[2px] h-[1.1em] ml-0.5 align-middle bg-accent-blue ${phase === 'pausing' ? 'opacity-0' : 'animate-pulse'
                }`}
              aria-hidden="true"
            />
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a href="#projects" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-accent-blue to-accent-violet rounded-xl shadow-lg hover:shadow-accent-blue/25 hover:-translate-y-0.5 transition-all duration-300">
              Explore My Work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
            <a href="/cv/Owishik_Biswas_CV.pdf" download className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-ink bg-surface border border-line rounded-xl hover:bg-white/5 hover:border-white/20 transition-colors">
              Download CV
              <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" /></svg>
            </a>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-mono text-xs text-mute tracking-widest uppercase">Connect</span>
            <div className="h-px w-12 bg-line"></div>
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/owishik" target="_blank" rel="noopener noreferrer" className="p-2 text-secondary hover:text-accent-blue hover:bg-accent-blue/10 rounded-lg transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
              </a>
              <a href="https://upwork.com/freelancers/owishik" target="_blank" rel="noopener noreferrer" className="p-2 text-secondary hover:text-green-500 hover:bg-green-500/10 rounded-lg transition-colors" aria-label="Upwork">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.56 7.68c-1.87 0-3.31 1.24-3.9 3.06-.32-1.53-1.13-3.79-2.02-5.38l-.98 1.86c.75 1.37 1.53 3.66 1.87 5.16l-1.98-.01v2.1h2.15c-.09 1.85-1.02 2.99-2.55 2.99-1.94 0-2.9-1.56-2.9-4.05V6.7H6.13v6.71c0 3.71 1.93 6.07 4.73 6.07 1.9 0 3.24-.94 3.98-2.5.4 1.35 1.55 2.5 3.72 2.5 2.87 0 4.94-2.34 4.94-5.9 0-3.56-2.07-5.9-4.94-5.9zm0 9.68c-1.36 0-2.15-1.13-2.15-3.78 0-2.65.79-3.78 2.15-3.78 1.35 0 2.14 1.13 2.14 3.78 0 2.65-.79 3.78-2.14 3.78z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Premium Portrait Card */}
        <div className="relative mx-auto lg:mx-0 max-w-sm w-full z-10 mt-10 lg:mt-0">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-card border border-line shadow-2xl group">
            {/* Inner Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/10 to-accent-violet/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

            <img
              src="/images/hero.png"
              alt="Portrait of Owishik Biswas"
              className="w-full h-full object-cover object-center grayscale-[0.2] contrast-[1.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'flex'; }}
            />

            {/* Fallback Placeholder */}
            <div className="absolute inset-0 hidden items-center justify-center bg-surface">
              <span className="font-display text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-accent-blue to-accent-violet">OB</span>
            </div>

            {/* Bottom Overlay Gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-void to-transparent z-10"></div>

            {/* System Online Badge */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap">
              <div className="px-4 py-2 rounded-xl backdrop-blur-md bg-void/60 border border-line flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                <span className="font-mono text-xs tracking-wider text-ink font-semibold">SYSTEM.ONLINE</span>
              </div>
            </div>
          </div>

          {/* Floating Tech Badges */}
          {techBadges.map((badge, idx) => (
            <div
              key={idx}
              className={`absolute z-30 ${badge.position} animate-bounce`}
              style={{ animationDuration: '3s', animationDelay: badge.delay }}
            >
              <div className={`px-3 py-1.5 rounded-lg backdrop-blur-md ${badge.bg} border ${badge.border} flex items-center shadow-xl`}>
                <span className={`font-mono text-xs font-semibold ${badge.color}`}>{badge.name}</span>
              </div>
            </div>
          ))}

          {/* Decorative Corner Lines */}
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t border-l border-accent-blue/30 rounded-tl-3xl opacity-50"></div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b border-r border-accent-violet/30 rounded-br-3xl opacity-50"></div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
