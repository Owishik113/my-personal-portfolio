import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-line mt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-secondary text-sm">
          &copy; {new Date().getFullYear()} Owishik. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="https://linkedin.com/in/owishik" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent-blue transition-colors text-sm font-medium">
            LinkedIn
          </a>
          <a href="https://upwork.com/freelancers/owishik" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent-blue transition-colors text-sm font-medium">
            Upwork
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
