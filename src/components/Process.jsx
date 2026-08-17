import React from 'react';

const Process = () => {
  return (
    <section id="process" className="relative py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-6">
            <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">07 / Process</span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            How an engagement runs.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <span className="font-display text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-accent-blue/20 to-accent-blue/5 mb-6 group-hover:from-accent-blue/40 group-hover:to-accent-blue/10 transition-colors">
                01
              </span>
              <h3 className="font-display font-bold text-xl text-ink mb-3 group-hover:text-accent-blue transition-colors">Discover</h3>
              <p className="text-secondary leading-relaxed">
                Understand the goal, constraints, and success criteria before any work begins.
              </p>
            </div>
          </div>

          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1" style={{transitionDelay: '100ms'}}>
            <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <span className="font-display text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-accent-violet/20 to-accent-violet/5 mb-6 group-hover:from-accent-violet/40 group-hover:to-accent-violet/10 transition-colors">
                02
              </span>
              <h3 className="font-display font-bold text-xl text-ink mb-3 group-hover:text-accent-violet transition-colors">Plan</h3>
              <p className="text-secondary leading-relaxed">
                Map the technical and business requirements into a clear, scoped approach.
              </p>
            </div>
          </div>

          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1" style={{transitionDelay: '200ms'}}>
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <span className="font-display text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-accent-cyan/20 to-accent-cyan/5 mb-6 group-hover:from-accent-cyan/40 group-hover:to-accent-cyan/10 transition-colors">
                03
              </span>
              <h3 className="font-display font-bold text-xl text-ink mb-3 group-hover:text-accent-cyan transition-colors">Execute</h3>
              <p className="text-secondary leading-relaxed">
                Build, analyze, and iterate with regular checkpoints and clear communication.
              </p>
            </div>
          </div>

          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-1" style={{transitionDelay: '300ms'}}>
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <span className="font-display text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-accent-blue/20 to-accent-blue/5 mb-6 group-hover:from-accent-blue/40 group-hover:to-accent-blue/10 transition-colors">
                04
              </span>
              <h3 className="font-display font-bold text-xl text-ink mb-3 group-hover:text-accent-blue transition-colors">Deliver</h3>
              <p className="text-secondary leading-relaxed">
                Hand off a reliable, well-documented outcome aligned with the original goal.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Process;
