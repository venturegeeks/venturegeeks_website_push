
import React from 'react';
import { ArrowRight, Cpu, Layers, Workflow, SearchCheck } from 'lucide-react';

const Hero: React.FC = () => {
  const CAL_LINK = "https://cal.com/venturegeeks-atharv/30min";

  const scrollToSolutions = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('solutions');
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-400 text-xs font-medium mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Scaling the future of Capital with AI
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-zinc-500">
              Intelligence built for
            </span>
            <br />
            <span className="text-white relative">
              Asset Managers.
              <svg className="absolute -bottom-2 left-0 w-full h-2 text-teal-500/30" viewBox="0 0 400 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation">
                <path d="M2 18C100 5 300 5 398 18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed max-w-2xl">
            VentureGeeks implements enterprise-grade AI infrastructure and autonomous workflows for VC and PE firms to modernize deal-flow and internal operations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-20">
            <a
              href={CAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cute-button gap-2 group"
              aria-label="Transform Your Firm (opens in new tab)"
            >
              Transform Your Firm
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>
            <button 
              onClick={scrollToSolutions}
              className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all font-bold backdrop-blur-sm"
            >
              View AI Solutions
            </button>
          </div>
        </div>

        {/* Feature Grid/Cards */}
        <div id="solutions" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
          <FeatureCard 
            icon={<Cpu className="w-6 h-6" />}
            title="Custom Infrastructure"
            description="Proprietary LLM pipelines tailored to your firm's specific investment thesis and compliance needs."
          />
          <FeatureCard 
            icon={<Workflow className="w-6 h-6" />}
            title="Deal-Flow Automation"
            description="Autonomous sorting and data extraction from pitch decks to ensure your team never misses a signal."
          />
          <FeatureCard 
            icon={<SearchCheck className="w-6 h-6" />}
            title="Due Diligence AI"
            description="High-speed semantic analysis of data rooms, tech audits, and competitor landscapes."
          />
          <FeatureCard 
            icon={<Layers className="w-6 h-6" />}
            title="Portfolio Intelligence"
            description="Real-time monitoring and reporting infrastructure for your entire portfolio with predictive AI."
          />
        </div>
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => {
  return (
    <div className="group relative p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md hover:border-[#8F98FF]/30 hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 cursor-default">
      {/* Icon Animation */}
      <div className="mb-6 p-3 rounded-lg bg-white/5 w-fit text-zinc-400 group-hover:text-[#8F98FF] group-hover:scale-110 transition-all duration-300" aria-hidden="true">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white transition-colors">{title}</h3>
      <p className="text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">
        {description}
      </p>
      
      {/* Card Border Glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-500">
        <div className="absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-[#8F98FF]/50 to-transparent blur-sm" />
      </div>
    </div>
  );
};

export default Hero;
