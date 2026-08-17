import React from 'react';

const Education = () => {
  return (
    <section id="education" className="relative py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-6">
            <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">05 / Education</span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            Academic foundation.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* MBA */}
          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <span className="inline-block px-3 py-1 mb-6 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue font-mono text-xs font-semibold uppercase self-start">
                Ongoing
              </span>
              <h3 className="font-display font-bold text-xl text-ink mb-2">Master of Business Administration</h3>
              <p className="text-secondary font-medium mb-6">North South University</p>
              <div className="mt-auto pt-6 border-t border-line/50">
                <p className="text-sm font-mono text-mute">Major: <span className="text-secondary">Finance</span></p>
              </div>
            </div>
          </div>

          {/* BSc */}
          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden" style={{transitionDelay: '100ms'}}>
            <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <span className="inline-block px-3 py-1 mb-6 rounded-full bg-surface border border-line text-mute font-mono text-xs font-semibold uppercase self-start">
                2018 – 2023
              </span>
              <h3 className="font-display font-bold text-xl text-ink mb-2">B.Sc. in Computer Science & Engineering</h3>
              <p className="text-secondary font-medium mb-6">American International University-Bangladesh</p>
              <div className="mt-auto pt-6 border-t border-line/50">
                <p className="text-sm font-mono text-mute">Major: <span className="text-secondary">Information Systems</span></p>
                <p className="text-sm font-mono text-mute mt-1">CGPA: <span className="text-secondary">3.08</span></p>
              </div>
            </div>
          </div>

          {/* HSC */}
          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden" style={{transitionDelay: '200ms'}}>
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <span className="inline-block px-3 py-1 mb-6 rounded-full bg-surface border border-line text-mute font-mono text-xs font-semibold uppercase self-start">
                2015 – 2017
              </span>
              <h3 className="font-display font-bold text-xl text-ink mb-2">Higher Secondary Certificate</h3>
              <p className="text-secondary font-medium mb-6">Group: Science</p>
              <div className="mt-auto pt-6 border-t border-line/50">
                <p className="text-sm font-mono text-mute">GPA: <span className="text-secondary">5.00</span></p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
