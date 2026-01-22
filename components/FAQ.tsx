
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

const faqData: FAQItem[] = [
  {
    question: "How long does a typical AI implementation take?",
    answer: "Implementation timelines vary based on the scale of the firm's infrastructure. We typically begin with a detailed audit to understand existing workflows before designing a custom rollout strategy."
  },
  {
    question: "Do we own the intellectual property of the custom AI you build?",
    answer: "Yes. All code, bespoke model configurations, and automation logic developed specifically for your environment are owned by your firm. We provide the expertise to build and hand over the keys."
  },
  {
    question: "Is our proprietary data safe with LLMs?",
    answer: "We prioritize security above all. Our solutions utilize enterprise isolation layers and private endpoints to ensure that sensitive investment data never contributes to external model training or leaves your controlled environment."
  },
  {
    question: "Can your tools integrate with our existing CRM like Salesforce or Affinity?",
    answer: "Yes. Our systems are built to interface directly with industry-standard CRMs and communication platforms, ensuring AI-generated insights flow naturally into your team's daily tools."
  },
  {
    question: "What is the expected ROI for a VC firm?",
    answer: "ROI is measured by institutional efficiency and signal clarity. By automating high-volume, low-context manual tasks, firms can free up their investment teams to focus on high-conviction decision-making and strategic portfolio growth."
  }
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-black/40 border-y border-white/5 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Common Questions</h2>
          <p className="text-zinc-500">Understanding the impact of AI on investment operations.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, idx) => (
            <div
              key={idx}
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                activeIndex === idx ? 'border-white/20 bg-white/[0.03]' : 'border-white/10 hover:border-white/20'
              }`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex justify-between items-center text-left"
                aria-expanded={activeIndex === idx}
                aria-controls={`faq-answer-${idx}`}
                id={`faq-question-${idx}`}
              >
                <span className="font-semibold text-lg">{item.question}</span>
                {activeIndex === idx ? <ChevronUp className="w-5 h-5 text-[#8F98FF]" aria-hidden="true" /> : <ChevronDown className="w-5 h-5 text-zinc-500" aria-hidden="true" />}
              </button>

              <div
                id={`faq-answer-${idx}`}
                role="region"
                aria-labelledby={`faq-question-${idx}`}
                aria-hidden={activeIndex !== idx}
                className={`px-8 transition-all duration-300 ${activeIndex === idx ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-zinc-400 leading-relaxed">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
