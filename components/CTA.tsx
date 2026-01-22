
import React from 'react';
import { Calendar } from 'lucide-react';

const CTA: React.FC = () => {
  const CAL_LINK = "https://cal.com/venturegeeks-atharv/30min";

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden bg-white text-black p-12 md:p-20 flex flex-col items-center text-center shadow-[0_0_50px_rgba(255,255,255,0.1)]">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" aria-hidden="true">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation">
              <defs>
                <pattern id="grid-cta" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-cta)" />
            </svg>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter relative z-10">
            Ready to automate <br className="hidden md:block" /> your investment edge?
          </h2>
          <p className="text-zinc-600 text-lg md:text-xl max-w-2xl mb-12 relative z-10 leading-relaxed font-medium">
            Join forward-thinking VCs who are looking to eliminate manual work and find high-conviction deals faster.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <a
              href={CAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cute-button gap-3 !bg-[#111] !text-white !border-[#111] hover:!bg-[#8F98FF] hover:!text-black hover:!border-[#8F98FF] hover:shadow-[0_0_30px_rgba(143,152,255,0.4)]"
              aria-label="Book a Call (opens in new tab)"
            >
              <Calendar className="w-5 h-5" aria-hidden="true" />
              Book a Call
            </a>
          </div>
          
          <div className="mt-12 pt-8 border-t border-black/10 w-full flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-60 relative z-10">
            <span className="font-bold text-sm tracking-widest uppercase">Venture Capital</span>
            <span className="font-bold text-sm tracking-widest uppercase">Private Equity</span>
            <span className="font-bold text-sm tracking-widest uppercase">Family Offices</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
