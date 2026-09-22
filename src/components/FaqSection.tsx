import React, { useState } from 'react';
import { FAQS_DATA } from '../data/campaignData';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>([FAQS_DATA[0].id]);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#F1EEE7] border-b border-[#2E4D64]/10 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#2E4D64]/10 text-[#2E4D64] mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#F0A26A]" />
            FAQ
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] tracking-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Perguntas Frequentes
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#2E4D64]/80">
            Tire suas dúvidas sobre o curso livre, formatos das aulas, acesso e a campanha Todos pelo Joe.
          </p>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS_DATA.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#2E4D64]/10 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full py-4.5 px-6 flex items-center justify-between text-left gap-4 hover:bg-[#F1EEE7]/40 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-base sm:text-lg text-[#2E4D64]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#F1EEE7] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#2E4D64] text-white' : 'text-[#2E4D64]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#2E4D64]/85 leading-relaxed border-t border-[#2E4D64]/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
