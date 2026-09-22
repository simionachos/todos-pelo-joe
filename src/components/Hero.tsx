import React from 'react';
import { CAMPAIGN_META } from '../data/campaignData';
import { Logo } from './Logo';
import { Heart, BookOpen, Calendar, ArrowUpRight, Share2, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenShareModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenShareModal }) => {
  return (
    <section id="inicio" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#F1EEE7]">
      {/* Background aesthetic gradients with brand palette */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-gradient-to-b from-[#F5BD67]/20 via-[#F0A26A]/10 to-transparent blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-40 -left-20 w-80 h-80 bg-[#5F7666]/10 rounded-full blur-2xl -z-10 pointer-events-none" />
      <div className="absolute top-60 -right-20 w-96 h-96 bg-[#2E4D64]/10 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Logo Display */}
        <div className="flex justify-center mb-7">
          <Logo variant="full" />
        </div>

        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#2E4D64]/10 text-[#2E4D64] border border-[#2E4D64]/15 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A26A]" />
            Curso Livre com Membros da EBP & AMP
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#5F7666]/10 text-[#5F7666] border border-[#5F7666]/20 shadow-2xs">
            <Calendar className="w-3.5 h-3.5" />
            05 de Outubro a 14 de Dezembro
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F0A26A]/15 text-[#B85717] border border-[#F0A26A]/30 shadow-2xs">
            <Heart className="w-3.5 h-3.5 fill-current" />
            100% Revertido à Campanha Todos pelo Joe
          </span>
        </div>

        {/* Main Editorial Headlines strictly based on requested copy */}
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2E4D64] leading-[1.18]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {CAMPAIGN_META.courseTitle}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#2E4D64]/90 max-w-3xl mx-auto leading-relaxed font-normal">
            {CAMPAIGN_META.courseSubtitle}
          </p>

          <p className="mt-5 text-base sm:text-lg font-semibold text-[#F0A26A] uppercase tracking-wider">
            {CAMPAIGN_META.courseTagline}
          </p>

          {/* Primary Action Button [INSCREVER-ME] */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a
              href="#investimento"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4.5 text-base sm:text-lg font-bold uppercase tracking-wider text-white bg-[#2E4D64] hover:bg-[#22394a] rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              <BookOpen className="w-5 h-5 text-[#F5BD67]" />
              <span>INSCREVER-ME</span>
            </a>

            <a
              href={CAMPAIGN_META.vakinhaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-bold uppercase tracking-wider text-[#5F7666] bg-white border-2 border-[#5F7666]/30 hover:border-[#5F7666] hover:bg-[#5F7666]/5 rounded-2xl transition-all shadow-xs"
            >
              <Heart className="w-4 h-4 text-[#5F7666] fill-current" />
              <span>Apoiar na Vakinha</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>

            <button
              onClick={onOpenShareModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-semibold uppercase tracking-wider text-[#2E4D64] bg-white/80 hover:bg-white border border-[#2E4D64]/20 rounded-2xl transition-all shadow-xs"
            >
              <Share2 className="w-4 h-4 text-[#F0A26A]" />
              <span>Compartilhar</span>
            </button>
          </div>

          {/* Value Micro-props */}
          <div className="mt-8 pt-6 border-t border-[#2E4D64]/10 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-[#2E4D64]/75">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#5F7666]" />
              9 Encontros Semanais pelo Zoom
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#5F7666]" />
              Acesso de 1 Ano às Gravações
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#5F7666]" />
              Garantia de 7 Dias após 05/10
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#5F7666]" />
              Plataforma Kiwify
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
