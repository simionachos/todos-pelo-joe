import React from 'react';
import { CAMPAIGN_META } from '../data/campaignData';
import { Logo } from './Logo';
import { Heart, Lock, ArrowUpRight, Share2 } from 'lucide-react';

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
        {/* Brand Logo Display (hidden on mobile, visible on desktop/tablet) */}
        <div className="hidden sm:flex justify-center mb-8">
          <Logo variant="full" />
        </div>

        {/* Main Editorial Headlines strictly based on requested copy */}
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2E4D64] leading-[1.15]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            <span className="block">Estruturas Clínicas</span>
            <span className="block text-2xl sm:text-4xl lg:text-5xl font-semibold mt-2 sm:mt-3 text-[#2E4D64]/90">
              Fundamentos da Prática Clínica Lacaniana
            </span>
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
              href={CAMPAIGN_META.kiwifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4.5 text-base sm:text-lg font-bold uppercase tracking-wider text-white bg-[#2E4D64] hover:bg-[#22394a] rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              <Lock className="w-5 h-5 text-[#F5BD67]" />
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
        </div>
      </div>
    </section>
  );
};
