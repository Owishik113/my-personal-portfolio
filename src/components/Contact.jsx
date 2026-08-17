import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t border-line overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[500px] bg-gradient-to-tr from-accent-blue/5 via-accent-violet/5 to-accent-cyan/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-line mb-6">
            <span className="font-mono text-xs font-semibold text-accent-blue tracking-widest uppercase">08 / Contact</span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight mb-6">
            Have a project, opportunity, or idea in mind?
          </h2>
          <p className="text-secondary text-lg leading-relaxed mb-10">
            Whether you need digital project support, technical assistance, business analysis, or a reliable professional for your next initiative, feel free to get in touch.
          </p>

          <div className="space-y-4">
            <a href="mailto:owishikofficial@gmail.com" className="group flex items-center gap-4 p-4 rounded-2xl bg-surface border border-line hover:border-accent-blue/40 transition-colors">
              <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l9 6 9-6M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z"/></svg>
              </div>
              <span className="font-medium text-ink group-hover:text-accent-blue transition-colors">owishikofficial@gmail.com</span>
            </a>
            <a href="tel:+8801757702567" className="group flex items-center gap-4 p-4 rounded-2xl bg-surface border border-line hover:border-accent-violet/40 transition-colors">
              <div className="w-10 h-10 rounded-full bg-accent-violet/10 flex items-center justify-center text-accent-violet group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h2.28a1 1 0 01.97.76l1 4a1 1 0 01-.5 1.11L7.1 9.9a13 13 0 006 6l1.03-1.65a1 1 0 011.11-.5l4 1a1 1 0 01.76.97V19a2 2 0 01-2 2h-1C9.16 21 3 14.84 3 7V5z"/></svg>
              </div>
              <span className="font-medium text-ink group-hover:text-accent-violet transition-colors">+880 1757-702567</span>
            </a>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-line">
              <div className="w-10 h-10 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21c-4.5-4.2-7-7.8-7-11a7 7 0 0114 0c0 3.2-2.5 6.8-7 11z"/><circle cx="12" cy="10" r="2.5" strokeWidth="1.5"/></svg>
              </div>
              <span className="font-medium text-ink">Dhaka, Bangladesh</span>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <a href="https://linkedin.com/in/owishik" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center text-secondary hover:text-accent-blue hover:border-accent-blue/40 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
              </a>
              <a href="https://upwork.com/freelancers/owishik" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.56 7.68c-1.87 0-3.31 1.24-3.9 3.06-.32-1.53-1.13-3.79-2.02-5.38l-.98 1.86c.75 1.37 1.53 3.66 1.87 5.16l-1.98-.01v2.1h2.15c-.09 1.85-1.02 2.99-2.55 2.99-1.94 0-2.9-1.56-2.9-4.05V6.7H6.13v6.71c0 3.71 1.93 6.07 4.73 6.07 1.9 0 3.24-.94 3.98-2.5.4 1.35 1.55 2.5 3.72 2.5 2.87 0 4.94-2.34 4.94-5.9 0-3.56-2.07-5.9-4.94-5.9zm0 9.68c-1.36 0-2.15-1.13-2.15-3.78 0-2.65.79-3.78 2.15-3.78 1.35 0 2.14 1.13 2.14 3.78 0 2.65-.79 3.78-2.14 3.78z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div>
          <form id="contactForm" className="p-8 sm:p-10 rounded-3xl bg-card border border-line shadow-2xl relative overflow-hidden" noValidate>
            {/* Form Glow */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent-blue/10 blur-[60px] rounded-full pointer-events-none"></div>

            <p className="font-mono text-xs text-mute mb-8 border-b border-line/50 pb-4">
              FRONT-END DEMO — no message is sent to a server. Use the email link above to receive real messages.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="fname" className="block text-sm font-medium text-secondary mb-2">Name <span aria-hidden="true" className="text-accent-blue">*</span></label>
                <input id="fname" name="name" type="text" className="w-full px-4 py-3 rounded-xl bg-surface border border-line focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-ink" required autoComplete="name" aria-required="true" />
              </div>
              <div>
                <label htmlFor="femail" className="block text-sm font-medium text-secondary mb-2">Email <span aria-hidden="true" className="text-accent-blue">*</span></label>
                <input id="femail" name="email" type="email" className="w-full px-4 py-3 rounded-xl bg-surface border border-line focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-ink" required autoComplete="email" aria-required="true" />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="fsubject" className="block text-sm font-medium text-secondary mb-2">Subject <span aria-hidden="true" className="text-accent-blue">*</span></label>
              <input id="fsubject" name="subject" type="text" className="w-full px-4 py-3 rounded-xl bg-surface border border-line focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-ink" required aria-required="true" />
            </div>

            <div className="mb-8">
              <label htmlFor="fmessage" className="block text-sm font-medium text-secondary mb-2">Message <span aria-hidden="true" className="text-accent-blue">*</span></label>
              <textarea id="fmessage" name="message" rows="5" className="w-full px-4 py-3 rounded-xl bg-surface border border-line focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-ink resize-none" required aria-required="true"></textarea>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="px-8 py-3 rounded-xl bg-gradient-to-r from-accent-blue to-accent-violet text-white font-semibold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300">
                Send Message
              </button>
              <a id="mailtoFallback" href="mailto:owishikofficial@gmail.com" className="px-6 py-3 rounded-xl bg-surface border border-line text-secondary hover:text-ink transition-colors font-medium text-sm">
                Or email directly
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
