import React, { useEffect, useRef, useState } from 'react';

const skills = [
  { label: 'AI & Automation',         pct: 88, color: 'from-accent-blue to-accent-violet' },
  { label: 'Financial Analysis',      pct: 82, color: 'from-accent-violet to-pink-500'    },
  { label: 'SEO & Digital Marketing', pct: 85, color: 'from-accent-cyan to-accent-blue'   },
  { label: 'UI/UX & Web Dev',         pct: 78, color: 'from-green-400 to-accent-cyan'     },
  { label: 'Virtual Assistance',      pct: 92, color: 'from-accent-blue to-accent-cyan'   },
];

const SkillBar = ({ label, pct, color, animate }) => (
  <div>
    <div className="flex justify-between mb-1.5">
      <span className="text-xs font-mono font-semibold text-secondary tracking-wide">{label}</span>
      <span className="text-xs font-mono text-accent-blue">{pct}%</span>
    </div>
    <div className="h-1.5 rounded-full bg-surface overflow-hidden">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
        style={{ width: animate ? `${pct}%` : '0%' }}
      />
    </div>
  </div>
);

const TerminalLine = ({ prompt, value, color = 'text-green-400' }) => (
  <div className="flex gap-2 font-mono text-xs leading-relaxed">
    <span className="text-secondary shrink-0">{prompt}</span>
    <span className={color}>{value}</span>
  </div>
);

const About = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes terminalBlink { 0%,100%{opacity:1} 50%{opacity:0} }
        .terminal-cursor { animation: terminalBlink 1s step-end infinite; }
      `}</style>

      <section ref={sectionRef} id="about" className="relative py-24 sm:py-32 overflow-hidden">

        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-accent-violet/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">

          {/* Section label */}
          <div className="flex items-center gap-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line">
              <svg className="w-3.5 h-3.5 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">01 / About</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-accent-blue/30 to-transparent" />
          </div>

          {/* Two-column layout */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT — Terminal card */}
            <div className="rounded-2xl bg-[#0d1117] border border-white/8 overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8 bg-white/3">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 font-mono text-xs text-white/30">owishik@portfolio ~ profile.sh</span>
              </div>
              <div className="p-6 space-y-2.5">
                <TerminalLine prompt="$" value="cat profile.json" color="text-white/60" />
                <TerminalLine prompt="›" value='"name": "Owishik Biswas"' color="text-accent-cyan" />
                <TerminalLine prompt="›" value='"degree": "B.Sc. CSE | MBA Finance"' color="text-yellow-400" />
                <TerminalLine prompt="›" value='"location": "Dhaka, Bangladesh"' color="text-green-400" />
                <TerminalLine prompt="›" value='"status": "Open to opportunities ✓"' color="text-accent-violet" />
                <TerminalLine prompt="›" value='"upwork": "Top Rated | 100% JSS"' color="text-accent-blue" />
                <div className="flex gap-2 font-mono text-xs mt-2">
                  <span className="text-secondary">$</span>
                  <span className="terminal-cursor text-accent-blue">▋</span>
                </div>
              </div>
            </div>

            {/* RIGHT — Skill bars */}
            <div className="space-y-8">

              {/* Skill bars card */}
              <div className="rounded-2xl border border-line bg-card/60 backdrop-blur-sm p-6 space-y-5">
                <p className="font-mono text-xs text-secondary tracking-widest uppercase mb-1">Core Competencies</p>
                {skills.map((s) => (
                  <SkillBar key={s.label} {...s} animate={visible} />
                ))}
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {['Python', 'AI Agents', 'Excel & Power BI', 'SEO Tools', 'Laravel', 'React', 'Financial Modelling', 'CRM', 'Workflow Automation', 'Banking Ops'].map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-surface border border-line text-xs font-medium text-mute hover:text-ink hover:border-accent-blue/30 transition-all duration-200 cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
};

export default About;
