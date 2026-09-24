import React from 'react';
import { CAMPAIGN_META } from '../data/campaignData';
import { Logo } from './Logo';
import { BookOpen, Heart, ArrowUpRight, Lock, Sparkles } from 'lucide-react';

export const FinalCtaSection: React.FC = () => {
  return (
    <section id="chamada-final" className="py-20 sm:py-28 bg-[#2E4D64] text-white relative overflow-hidden">
      {/* Decorative gradient accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F0A26A]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#5F7666]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="flex justify-center mb-6">
          <Logo variant="horizontal-white" />
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#F5BD67] bg-white/10 border border-white/15 mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Formação Clínica & Solidariedade Ativa
        </span>

        <h2
          className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-6"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {CAMPAIGN_META.ctaFinalText}
        </h2>

        <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10">
          9 encontros ao vivo pelo Zoom com grandes referências da Psicanálise, acesso às gravações por 1 ano e 100% da arrecadação destinada ao tratamento de saúde de Joel.
        </p>

        {/* Action Button [INSCREVER-ME] */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={CAMPAIGN_META.kiwifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-5 rounded-2xl font-bold text-base sm:text-lg uppercase tracking-wider text-[#2E4D64] bg-[#F5BD67] hover:bg-[#f3b350] shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5"
          >
            <Lock className="w-5 h-5 text-[#2E4D64]" />
            <span>INSCREVER-ME</span>
          </a>

          <a
            href={CAMPAIGN_META.vakinhaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-5 rounded-2xl font-bold text-sm sm:text-base uppercase tracking-wider text-white bg-white/15 hover:bg-white/25 border border-white/30 transition-all"
          >
            <Heart className="w-4 h-4 text-[#F0A26A] fill-current" />
            <span>Apoiar pela Vakinha</span>
            <ArrowUpRight className="w-4 h-4 opacity-70" />
          </a>
        </div>

        <p className="mt-6 text-xs text-white/60">
          Início: 05 de Outubro • Garantia de 7 dias após a 1ª aula • Pagamento 100% seguro via Kiwify
        </p>
      </div>
    </section>
  );
};
