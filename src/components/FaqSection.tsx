import React, { useState } from 'react';
import { FAQS_DATA } from '../data/campaignData';
import { ChevronDown, HelpCircle, MessageSquare, Mail } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>([FAQS_DATA[0].id]);
  const [selectedFilter, setSelectedFilter] = useState<'todos' | 'curso' | 'campanha' | 'transmissao'>('todos');

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs =
    selectedFilter === 'todos'
      ? FAQS_DATA
      : FAQS_DATA.filter((item) => item.category === selectedFilter);

  return (
    <section id="faq" className="py-20 bg-[#F1EEE7] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#2E4D64]/10 text-[#2E4D64] mb-3">
            Perguntas Frequentes
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#2E4D64] tracking-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Dúvidas sobre o Curso e a Campanha
          </h2>
          <p className="mt-3 text-base text-[#2E4D64]/80">
            Transparência e clareza sobre cronograma, acesso às aulas, destinação dos recursos e certificação.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { key: 'todos', label: 'Todas as Dúvidas' },
            { key: 'curso', label: 'Sobre o Curso & Metodologia' },
            { key: 'campanha', label: 'Sobre o Tratamento & Doações' },
            { key: 'transmissao', label: 'Acesso & Gravações' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setSelectedFilter(tab.key as any)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedFilter === tab.key
                  ? 'bg-[#2E4D64] text-white shadow-xs'
                  : 'bg-white text-[#2E4D64]/80 hover:bg-white/80 border border-[#2E4D64]/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#2E4D64]/15 overflow-hidden transition-all shadow-2xs"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-[#2E4D64] leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'bg-[#2E4D64] text-white rotate-180' : 'bg-[#F1EEE7] text-[#2E4D64]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-1 text-sm sm:text-base text-[#1C2D3A]/85 leading-relaxed border-t border-[#2E4D64]/10 mt-1">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Contact Support Box */}
        <div className="mt-12 p-6 rounded-2xl bg-white/70 border border-[#2E4D64]/15 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-base font-bold text-[#2E4D64]">Ainda tem alguma dúvida?</h4>
            <p className="text-xs sm:text-sm text-[#2E4D64]/75">
              Nossa equipe de colegas organizadores está à disposição para ajudar.
            </p>
          </div>
          <a
            href="mailto:todospelojoe@solidariedade.org.br"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#2E4D64] bg-[#F1EEE7] hover:bg-[#e4dfd4] transition-all border border-[#2E4D64]/15 shrink-0"
          >
            <Mail className="w-4 h-4 text-[#F0A26A]" />
            <span>Falar com a Organização</span>
          </a>
        </div>
      </div>
    </section>
  );
};
