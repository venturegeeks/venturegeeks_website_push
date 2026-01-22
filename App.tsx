
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import BackgroundEffects from './components/BackgroundEffects';

const App: React.FC = () => {
  useEffect(() => {
    // Clean URL hash on initial load
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  useEffect(() => {
    // Subtle parallax effect on scroll
    const handleScroll = () => {
      const scrolled = window.scrollY;
      document.body.style.setProperty('--scroll', scrolled.toString());
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-teal-500/30 overflow-hidden">
      {/* Background Layer */}
      <BackgroundEffects />

      {/* Content Layer */}
      <div className="relative z-10">
        <Header />
        <main id="main-content">
          <Hero />
          <Services />
          <FAQ />
          <CTA />
        </main>
        
        <footer className="py-12 border-t border-white/5 bg-black/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
              <LogoIcon size={24} />
              <span className="font-bold tracking-tighter">VentureGeeks</span>
            </div>
            <p className="text-zinc-500 text-sm">
              © {new Date().getFullYear()} VentureGeeks. All rights reserved. Built for the future of finance.
            </p>
            <div className="flex gap-6 text-zinc-400 text-sm">
              <button type="button" className="hover:text-white transition-colors" aria-label="Privacy policy (coming soon)">Privacy</button>
              <button type="button" className="hover:text-white transition-colors" aria-label="Terms of service (coming soon)">Terms</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

// Reusable Logo Helper
export const LogoIcon: React.FC<{ size?: number; className?: string }> = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="VentureGeeks logo"
  >
    <rect x="15" y="60" width="15" height="25" rx="2" fill="currentColor" />
    <rect x="40" y="45" width="15" height="40" rx="2" fill="currentColor" />
    <rect x="65" y="35" width="15" height="50" rx="2" fill="currentColor" />
    <path 
      d="M10 80C10 80 25 55 47.5 50C70 45 75 45 85 25" 
      stroke="currentColor" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
    <circle cx="28" cy="65" r="4" fill="white" stroke="currentColor" strokeWidth="2" />
    <circle cx="53" cy="48" r="4" fill="white" stroke="currentColor" strokeWidth="2" />
    <path d="M80 25L90 20L85 30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default App;
