import React from 'react';

const expertiseData = [
  {
    title: 'Digital Project Execution',
    description: 'Bridging the gap between technical teams and business goals. Managing complex workflows and delivering digital outcomes on time.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
    ),
    color: 'from-accent-blue/20 to-transparent',
    border: 'group-hover:border-accent-blue/40',
    iconColor: 'text-accent-blue'
  },
  {
    title: 'Web & Frontend Development',
    description: 'Crafting responsive, performance-driven web interfaces using modern frameworks like React and Tailwind CSS.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
    ),
    color: 'from-accent-cyan/20 to-transparent',
    border: 'group-hover:border-accent-cyan/40',
    iconColor: 'text-accent-cyan'
  },
  {
    title: 'Financial Analysis',
    description: 'Leveraging MBA-level financial insight to evaluate business models, optimize operational costs, and support strategic decision-making.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
    ),
    color: 'from-accent-violet/20 to-transparent',
    border: 'group-hover:border-accent-violet/40',
    iconColor: 'text-accent-violet'
  },
  {
    title: 'SEO & Business Development',
    description: 'Implementing technical SEO best practices and discovering growth opportunities for expanding market reach and audience engagement.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
    ),
    color: 'from-green-500/20 to-transparent',
    border: 'group-hover:border-green-500/40',
    iconColor: 'text-green-500'
  }
];

const Expertise = () => {
  return (
    <section id="expertise" className="relative py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-6">
            <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">02 / Expertise</span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight mb-6">
            A cross-functional toolkit.
          </h2>
          <p className="text-lg text-secondary leading-relaxed">
            Four areas of practice, built up across academic training, freelance delivery, and internal operations roles.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {expertiseData.map((item, idx) => (
            <div key={idx} className={`group relative p-8 rounded-3xl bg-card border border-line transition-all duration-300 ${item.border} shadow-lg overflow-hidden`}>
              {/* Internal Glow on Hover */}
              <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-surface border border-line flex items-center justify-center mb-6 shadow-sm ${item.iconColor}`}>
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-ink mb-3">{item.title}</h3>
                <p className="text-secondary leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Expertise;
