import React, { useState, useEffect } from 'react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let currentSectionId = 'home';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
          currentSectionId = section.getAttribute('id');
        }
      });
      setActiveSection(currentSectionId);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-6xl px-4 sm:px-6">
      <div className="backdrop-blur-xl bg-card/60 border border-line rounded-2xl shadow-xl flex items-center justify-between h-16 px-5 transition-all duration-300">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 font-display font-bold tracking-tight text-lg text-ink group" aria-label="Owishik Biswas — Home">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 border border-accent-blue/30 text-accent-blue group-hover:border-accent-blue/60 transition-colors">
            <span className="text-sm">OB</span>
          </div>
          <span className="hidden sm:inline">Owishik<span className="text-accent-blue">.</span></span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 bg-surface/50 p-1 rounded-xl border border-line/50">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a 
                href={link.href} 
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${activeSection === link.href.substring(1) ? 'bg-white/10 text-ink shadow-sm' : 'text-secondary hover:text-ink hover:bg-white/5'}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-accent-blue to-accent-violet rounded-lg shadow-lg hover:shadow-accent-blue/25 hover:-translate-y-0.5 transition-all duration-300">
            Let's Connect
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </a>
          
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden p-2 rounded-lg text-secondary hover:text-ink hover:bg-white/5 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
        <div className="backdrop-blur-xl bg-card/90 border border-line rounded-2xl p-4 shadow-xl flex flex-col gap-2">
          {navLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeSection === link.href.substring(1) ? 'bg-white/10 text-ink' : 'text-secondary hover:text-ink hover:bg-white/5'}`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsOpen(false)} className="mt-2 block text-center px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-accent-blue to-accent-violet rounded-lg shadow-lg">
            Let's Connect
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
