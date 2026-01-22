
import React, { useState, useEffect } from 'react';
import { LogoIcon } from '../App';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const CAL_LINK = "https://cal.com/venturegeeks-atharv/30min";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Clean URL by removing any hash
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Keep URL clean without hash
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? 'bg-black/80 backdrop-blur-xl border-white/10 py-3' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-3 group cursor-pointer bg-transparent border-none p-0"
          aria-label="Go to homepage"
        >
          <div className="text-teal-500 group-hover:scale-110 transition-transform duration-300">
            <LogoIcon size={34} />
          </div>
          <span className="text-xl font-bold tracking-tighter">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">Venture</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#8F98FF] to-[#b4baff] group-hover:from-white group-hover:to-white transition-all duration-500">Geeks</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a 
            href="#infrastructure" 
            onClick={(e) => handleNavClick(e, 'infrastructure')}
            className="hover:text-white transition-colors"
          >
            Infrastructure
          </a>
          <a 
            href="#automation" 
            onClick={(e) => handleNavClick(e, 'automation')}
            className="hover:text-white transition-colors"
          >
            Automation
          </a>
          <a 
            href="#faq" 
            onClick={(e) => handleNavClick(e, 'faq')}
            className="hover:text-white transition-colors"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={CAL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="cute-button hover:shadow-[0_0_25px_rgba(143,152,255,0.6)]"
            aria-label="Book a Call (opens in new tab)"
          >
            Book a Call
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
