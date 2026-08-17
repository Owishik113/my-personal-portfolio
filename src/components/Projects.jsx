import React, { useState } from 'react';

const projectsData = [
  {
    title: 'Brain Tumor Detection (CNN)',
    category: 'Technology',
    description: 'An AI-driven diagnostic tool utilizing Convolutional Neural Networks for early and accurate brain tumor detection from MRI scans.',
    image: '/images/project_brain_tumor.jpg',
    tags: ['AI', 'Python', 'TensorFlow', 'Medical Imaging'],
    link: '#'
  },
  {
    title: 'Currency Portfolio Dashboard',
    category: 'Finance',
    description: 'A comprehensive financial dashboard for tracking, analyzing, and managing multi-currency investment portfolios with real-time data.',
    image: '/images/project_currency_portfolio.jpg',
    tags: ['React', 'Finance', 'Data Visualization', 'API Integration'],
    link: '#'
  },
  {
    title: 'EV Market Financial Analysis',
    category: 'Research',
    description: 'In-depth financial modeling and market research on the Electric Vehicle industry, assessing growth potential and operational efficiency.',
    image: '/images/project_ev_finance.jpg',
    tags: ['Financial Modeling', 'Market Research', 'Excel', 'Valuation'],
    link: '#'
  },
  {
    title: 'Garments Worker Welfare App',
    category: 'Business',
    description: 'A social impact application designed to streamline welfare distribution and support systems for garments factory workers in Bangladesh.',
    image: '/images/project_garments_welfare.jpg',
    tags: ['Mobile App', 'Social Impact', 'UI/UX', 'Operations'],
    link: '#'
  }
];

const categories = ['All', 'Technology', 'Finance', 'Research', 'Business'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projectsData.filter(project => 
    activeFilter === 'All' || project.category === activeFilter
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-6">
              {/* Projects folder icon */}
              <svg className="w-3.5 h-3.5 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
              </svg>
              <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">03 / Projects</span>
            </div>
            <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Selected work.
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-surface border border-line" role="tablist">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeFilter === category 
                    ? 'bg-gradient-to-r from-accent-blue to-accent-violet text-white shadow-lg' 
                    : 'text-secondary hover:text-ink hover:bg-white/5'
                }`}
                role="tab"
                aria-selected={activeFilter === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group relative flex flex-col rounded-3xl bg-card border border-line overflow-hidden shadow-xl hover:shadow-2xl hover:border-accent-blue/40 hover:-translate-y-1 transition-all duration-500">
              
              {/* Image Container */}
              <div className="relative h-[280px] sm:h-[320px] overflow-hidden bg-surface">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[0.2] group-hover:grayscale-0"
                  onError={(e) => { 
                    e.currentTarget.style.display='none'; 
                    e.currentTarget.nextElementSibling.style.display='flex'; 
                  }}
                />
                {/* Fallback Image */}
                <div className="absolute inset-0 hidden items-center justify-center bg-surface">
                  <span className="text-secondary font-mono text-sm">Image Unavailable</span>
                </div>
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60"></div>
                
                {/* View Project Button (Hover) */}
                <a 
                  href={project.link} 
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-void/40 backdrop-blur-sm z-20"
                >
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-void font-semibold text-sm hover:scale-105 transition-transform duration-300 shadow-lg">
                    View Case Study
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </span>
                </a>
              </div>

              {/* Content Container */}
              <div className="relative flex flex-col flex-grow p-8 z-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue font-mono text-xs tracking-wide uppercase">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-2xl text-ink mb-3 group-hover:text-accent-blue transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-secondary leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-surface border border-line text-xs font-medium text-mute">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 px-6 rounded-3xl border border-dashed border-line">
            <p className="text-lg text-secondary">No projects in this category yet — check back soon, or explore another filter above.</p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
