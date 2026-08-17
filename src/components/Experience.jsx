import React from 'react';

const experienceData = [
  {
    location: 'REMOTE',
    role: 'Freelance Virtual Assistant & Digital Marketing Specialist',
    company: 'Upwork',
    points: [
      'Completed 25+ technical and digital marketing projects for international clients.',
      'Earned Top-Rated status with a 100% Job Success Score.',
      'Executed data extraction and workflow management tasks.',
      'Supported SEO campaigns that improved client visibility and operational efficiency.'
    ],
    color: 'from-accent-blue/20 to-transparent',
    dotColor: 'bg-accent-blue',
    shadowColor: 'shadow-[0_0_15px_rgba(59,130,246,0.6)]'
  },
  {
    location: 'DHAKA, BANGLADESH',
    role: 'Business Development Executive',
    company: 'Luminedge Bangladesh',
    points: [
      'Advised prospective students on international study-abroad programs.',
      'Streamlined admission documentation and compliance workflows.',
      'Coordinated with internal counseling teams.',
      'Aligned outreach campaigns with business growth targets.'
    ],
    color: 'from-accent-violet/20 to-transparent',
    dotColor: 'bg-accent-violet',
    shadowColor: 'shadow-[0_0_15px_rgba(139,92,246,0.6)]'
  },
  {
    location: 'DHAKA, BANGLADESH',
    role: 'IT & General Banking Intern',
    company: 'Standard Islami Bank PLC.',
    points: [
      'Supported core IT operations through system maintenance.',
      'Troubleshot hardware and software issues.',
      'Provided technical support to staff and users.',
      'Assisted in accurate daily financial transaction processing.',
      'Followed compliance standards.',
      'Resolved customer queries regarding retail banking services.'
    ],
    color: 'from-accent-cyan/20 to-transparent',
    dotColor: 'bg-accent-cyan',
    shadowColor: 'shadow-[0_0_15px_rgba(6,182,212,0.6)]'
  }
];

/* Data-flow packets — each packet flows from top (0%) to bottom (100%) */
const dataPackets = [
  { delay: '0s',    duration: '2.8s', color: 'rgba(59,130,246,0.95)',  glow: 'rgba(59,130,246,0.5)'   }, // blue
  { delay: '0.9s',  duration: '3.2s', color: 'rgba(139,92,246,0.95)',  glow: 'rgba(139,92,246,0.5)'   }, // violet
  { delay: '1.8s',  duration: '2.5s', color: 'rgba(6,182,212,0.95)',   glow: 'rgba(6,182,212,0.5)'    }, // cyan
  { delay: '2.6s',  duration: '3.6s', color: 'rgba(59,130,246,0.7)',   glow: 'rgba(59,130,246,0.3)'   }, // blue faint
  { delay: '3.5s',  duration: '2.9s', color: 'rgba(139,92,246,0.7)',   glow: 'rgba(139,92,246,0.3)'   }, // violet faint
];

const Experience = () => {
  return (
    <>
      {/* Keyframe injection */}
      <style>{`
        @keyframes dataFlow {
          0%   { top: -6px;   opacity: 0; }
          5%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { top: calc(100% + 6px); opacity: 0; }
        }
        .data-packet {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          left: 50%;
          transform: translateX(-50%);
          animation: dataFlow linear infinite;
          pointer-events: none;
        }
        /* mobile/tablet offsets */
        @media (max-width: 767px) {
          .data-packet { left: 0; transform: translateX(-50%); }
        }
      `}</style>

      <section id="experience" className="relative py-24 sm:py-32 border-t border-line">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">

          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-6">
              <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">04 / Experience</span>
            </div>
            <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Where the work happened.
            </h2>
          </div>

          <div className="relative mt-12 pl-4 sm:pl-8 md:pl-0">

            {/* ── Timeline line wrapper (needed for relative positioning of packets) ── */}
            <div className="absolute left-[15px] sm:left-[31px] md:left-1/2 md:-ml-px top-4 bottom-4 w-px">
              {/* Base gradient line */}
              <div className="absolute inset-0 bg-gradient-to-b from-accent-blue via-accent-violet to-accent-cyan opacity-25" />

              {/* Flowing data packets */}
              {dataPackets.map((pkt, i) => (
                <span
                  key={i}
                  className="data-packet"
                  style={{
                    background: pkt.color,
                    boxShadow: `0 0 8px 3px ${pkt.glow}, 0 0 18px 6px ${pkt.glow}`,
                    animationDelay: pkt.delay,
                    animationDuration: pkt.duration,
                  }}
                />
              ))}
            </div>

            <div className="space-y-12">
              {experienceData.map((item, idx) => (
                <div key={idx} className="relative flex flex-col md:flex-row justify-between items-center w-full group">

                  {/* Timeline Dot */}
                  <div className="absolute left-[-5px] sm:left-[11px] md:left-1/2 md:-ml-3 w-6 h-6 rounded-full bg-surface border border-line flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-125">
                    <div className={`w-2 h-2 rounded-full ${item.dotColor} ${item.shadowColor}`} />
                  </div>

                  {/* Content Container (Alternating left/right on Desktop) */}
                  <div className={`w-full md:w-5/12 ml-10 sm:ml-16 md:ml-0 ${idx % 2 === 0 ? 'md:pr-16 md:text-right md:flex md:flex-col md:items-end' : 'md:pl-16 md:ml-auto md:text-left md:flex md:flex-col md:items-start'}`}>

                    <div className="relative p-8 rounded-3xl bg-card border border-line shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden w-full text-left">
                      {/* Hover Glow */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                      <div className="relative z-10">
                        <span className="inline-block font-mono text-xs font-semibold text-secondary tracking-widest uppercase mb-4 px-3 py-1 rounded-full bg-surface border border-line">
                          {item.location}
                        </span>

                        <h3 className="font-display font-bold text-2xl text-ink mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-ink group-hover:to-secondary transition-all">
                          {item.role}
                        </h3>

                        <p className={`text-lg font-medium mb-6 ${item.dotColor.replace('bg-', 'text-')}`}>
                          {item.company}
                        </p>

                        <ul className="space-y-3">
                          {item.points.map((point, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-3 text-secondary">
                              <svg className={`w-5 h-5 shrink-0 mt-0.5 ${item.dotColor.replace('bg-', 'text-')}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="leading-relaxed text-sm">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Experience;
