
import React from 'react';
import { CheckCircle2, Zap, BarChart3, ShieldCheck, SearchCheck } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="infrastructure" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              AI Infrastructure <br /> 
              <span className="text-zinc-500">for the modern investor.</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              We don't just provide tools; we build the foundational systems that allow your firm to operate at modern speed with significantly reduced manual overhead.
            </p>
          </div>
        </div>

        <div id="automation" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ServiceItem 
            icon={<ShieldCheck className="w-5 h-5 text-emerald-400" />}
            title="Privacy-First Models"
            items={["Secure data handling", "PII filtering", "VPC-ready deployments"]}
          />
          <ServiceItem 
            icon={<Zap className="w-5 h-5 text-yellow-400" />}
            title="Smarter Sourcing"
            items={["Intelligent signal identification", "Inbound automation", "Warm intro scoring"]}
          />
          <ServiceItem 
            icon={<SearchCheck className="w-5 h-5 text-[#8F98FF]" />}
            title="AI Due Diligence"
            items={["Semantic data room audits", "Automated tech stack review", "Competitive mapping"]}
          />
          <ServiceItem 
            icon={<CheckCircle2 className="w-5 h-5 text-purple-400" />}
            title="Seamless Handoff"
            items={["CRM orchestration", "Slack/Teams notifications", "Workflow automation"]}
          />
        </div>
      </div>
      
      {/* Decorative Gradient Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#8F98FF]/10 blur-[150px] rounded-full pointer-events-none -z-10" />
    </section>
  );
};

const ServiceItem: React.FC<{ icon: React.ReactNode, title: string, items: string[] }> = ({ icon, title, items }) => (
  <div className="p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group bg-black/20 backdrop-blur-sm">
    <div className="mb-6" aria-hidden="true">{icon}</div>
    <h3 className="text-lg font-bold mb-6">{title}</h3>
    <ul className="space-y-4">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-center gap-3 text-zinc-500 group-hover:text-zinc-300 transition-colors">
          <div className="w-1 h-1 rounded-full bg-[#8F98FF]/50" aria-hidden="true" />
          <span className="text-sm">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Services;
