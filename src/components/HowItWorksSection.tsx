import React from 'react';
import { HOW_IT_WORKS_DATA, CAMPAIGN_META } from '../data/campaignData';
import { Settings, Calendar, Video, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="como-funciona" className="py-20 sm:py-24 bg-white border-b border-[#2E4D64]/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#5F7666] bg-[#5F7666]/10 mb-4">
            <Settings className="w-3.5 h-3.5 text-[#F0A26A]" />
            Metodologia & Formato
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {HOW_IT_WORKS_DATA.title}
          </h2>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* 6 Key Operational Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {HOW_IT_WORKS_DATA.items.map((item, index) => (
            <div
              key={index}
              className="bg-[#F1EEE7]/60 rounded-2xl p-6 sm:p-7 border border-[#2E4D64]/10 hover:border-[#2E4D64]/30 transition-all flex flex-col justify-between shadow-2xs"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F0A26A] mb-2 block">
                  Passo {item.number}
                </span>
                <h3 className="text-lg font-bold text-[#2E4D64] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#2E4D64]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Summary Banner */}
        <div className="bg-[#2E4D64] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-[#F5BD67]">
              Início confirmado: 05 de Outubro pelo Zoom
            </h4>
            <p className="text-sm text-white/80">
              Todas as 9 aulas ao vivo gravadas e disponíveis por 1 ano na plataforma Kiwify.
            </p>
          </div>

          <a
            href="#investimento"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider text-[#2E4D64] bg-[#F5BD67] hover:bg-[#f3b350] transition-transform hover:scale-[1.02] shrink-0 shadow-xs"
          >
            <span>Conferir Investimento</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
