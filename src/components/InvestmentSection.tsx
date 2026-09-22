import React from 'react';
import { INVESTMENT_DATA, CAMPAIGN_META } from '../data/campaignData';
import { Check, ShieldCheck, CreditCard, Sparkles, Heart, ArrowUpRight, Lock } from 'lucide-react';

export const InvestmentSection: React.FC = () => {
  return (
    <section id="investimento" className="py-20 sm:py-24 bg-white border-b border-[#2E4D64]/10 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#5F7666] bg-[#5F7666]/10 mb-4">
            <CreditCard className="w-3.5 h-3.5 text-[#F0A26A]" />
            Valores & Inscrição
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {INVESTMENT_DATA.title}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#2E4D64]/80">
            Aprender também é uma forma de cuidar. Garanta sua vaga no curso e apoie o Joel.
          </p>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* Pricing Card */}
        <div className="bg-[#F1EEE7]/80 rounded-3xl p-8 sm:p-12 border-2 border-[#2E4D64]/15 shadow-md relative overflow-hidden mb-12">
          {/* Subtle badge */}
          <div className="absolute top-0 right-0 bg-[#F0A26A] text-white text-[11px] font-bold uppercase tracking-widest px-6 py-2 rounded-bl-2xl shadow-xs">
            Curso Completo + Causa Solidária
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Price Display */}
            <div className="lg:col-span-5 text-center lg:text-left space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#5F7666] block">
                Valor do Curso Livre
              </span>
              <div className="flex items-baseline justify-center lg:justify-start gap-2">
                <span className="text-5xl sm:text-6xl font-bold text-[#2E4D64]" style={{ fontFamily: 'var(--font-serif)' }}>
                  {INVESTMENT_DATA.price}
                </span>
                <span className="text-base sm:text-lg text-[#2E4D64]/70 font-medium">
                  à vista
                </span>
              </div>
              <p className="text-sm font-semibold text-[#F0A26A]">
                {INVESTMENT_DATA.installment}
              </p>
              <p className="text-xs text-[#2E4D64]/70">
                Pagamento seguro processado pela plataforma oficial <strong>Kiwify</strong> via Cartão de Crédito, PIX ou Boleto.
              </p>

              {/* Primary Kiwify Button */}
              <div className="pt-4">
                <a
                  href={CAMPAIGN_META.kiwifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4.5 rounded-2xl font-bold text-base sm:text-lg uppercase tracking-wider text-white bg-[#2E4D64] hover:bg-[#22394a] shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-center"
                >
                  <Lock className="w-5 h-5 text-[#F5BD67]" />
                  <span>INSCREVER-ME NO CURSO</span>
                </a>
              </div>
            </div>

            {/* Right: What's Included */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#2E4D64]/10 shadow-2xs">
              <h3 className="text-base sm:text-lg font-bold text-[#2E4D64] mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F0A26A]" />
                O que está incluso neste valor:
              </h3>

              <ul className="space-y-3.5">
                {INVESTMENT_DATA.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#2E4D64]/90 leading-snug">
                    <div className="w-5 h-5 rounded-full bg-[#5F7666]/15 text-[#5F7666] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#5F7666]" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Section 9: Garantia Box */}
        <div id="garantia" className="bg-[#5F7666]/10 border border-[#5F7666]/25 rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6 shadow-2xs">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#5F7666] text-[#F5BD67] flex items-center justify-center shrink-0 shadow-xs">
            <ShieldCheck className="w-10 h-10" />
          </div>

          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5F7666] block">
              Compromisso e Transparência
            </span>
            <h3
              className="text-xl sm:text-2xl font-bold text-[#2E4D64]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Garantia Incondicional de 7 Dias
            </h3>
            <p className="text-sm sm:text-base text-[#2E4D64]/85 leading-relaxed">
              Garantia de 7 dias contados a partir da primeira aula (05/10), conforme definido na reunião. Caso você participe do primeiro encontro e sinta que o curso não atende às suas expectativas, seu investimento será 100% devolvido sem burocracias.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
