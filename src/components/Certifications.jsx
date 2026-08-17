import React from 'react';

const Certifications = () => {
  return (
    <section id="certifications" className="relative py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-6">
            <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">06 / Certifications & Leadership</span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            Recognition & involvement.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Certification Card */}
          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center border border-accent-blue/20 text-accent-blue mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15a4 4 0 100-8 4 4 0 000 8zM8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5"/></svg>
              </div>
              <h3 className="font-display font-bold text-xl text-ink mb-2">Professional Digital Marketing Certification</h3>
              <p className="text-secondary font-medium mb-6">Creative IT Institute</p>
              
              <div className="mt-auto pt-6 border-t border-line/50">
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <p className="text-sm font-mono text-mute">Grade: <span className="text-secondary">A+</span></p>
                  <p className="text-sm font-mono text-mute">Date: <span className="text-secondary">March 2024 – October 2024</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Leadership Card */}
          <div className="group relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-12 h-12 rounded-xl bg-accent-violet/10 flex items-center justify-center border border-accent-violet/20 text-accent-violet mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-1a4 4 0 00-4-4h-1M9 20H4v-1a4 4 0 014-4h1m6-4a3 3 0 11-6 0 3 3 0 016 0zm6 2a2.5 2.5 0 10-2-4m-10 4a2.5 2.5 0 112-4"/></svg>
              </div>
              <h3 className="font-display font-bold text-xl text-ink mb-6">Leadership & Involvement</h3>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-violet mt-2 shrink-0 shadow-[0_0_8px_rgba(139,92,246,0.8)]"></div>
                  <div>
                    <p className="text-secondary font-medium">First Joint Convener</p>
                    <p className="text-sm text-mute mt-0.5">Private University Student Alliance Goalanda (PUSAG)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-violet mt-2 shrink-0 shadow-[0_0_8px_rgba(139,92,246,0.8)]"></div>
                  <div>
                    <p className="text-secondary font-medium">Founder Member</p>
                    <p className="text-sm text-mute mt-0.5">EKOJ Jagorone</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Certifications;
