import React from 'react';
import { CAMPAIGN_META } from '../data/campaignData';
import { Logo } from './Logo';
import { Heart, BookOpen, Calendar, ShieldCheck, Share2, Users, ArrowUpRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenShareModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenShareModal }) => {
  const percentage = Math.min(
    Math.round((CAMPAIGN_META.currentRaisedAmount / CAMPAIGN_META.goalAmount) * 100),
    100
  );

  return (
    <section id="causa" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Delicate background decorative gradients using brand palette */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-gradient-to-b from-[#F5BD67]/15 via-[#F0A26A]/10 to-transparent blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-40 -left-20 w-80 h-80 bg-[#5F7666]/10 rounded-full blur-2xl -z-10 pointer-events-none" />
      <div className="absolute top-60 -right-20 w-96 h-96 bg-[#2E4D64]/10 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#2E4D64]/10 text-[#2E4D64] border border-[#2E4D64]/15 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A26A]" />
            Campanha Solidária de Psicanalistas
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#5F7666]/10 text-[#5F7666] border border-[#5F7666]/20 shadow-2xs">
            <Calendar className="w-3.5 h-3.5" />
            05 de Outubro a 14 de Dezembro de 2026
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F0A26A]/15 text-[#B85717] border border-[#F0A26A]/30 shadow-2xs">
            <Heart className="w-3.5 h-3.5 fill-current" />
            100% Revertido ao Tratamento de Joel
          </span>
        </div>

        {/* Central Brand Emblem */}
        <div className="flex justify-center mb-6">
          <Logo variant="full" />
        </div>

        {/* Main Editorial Headlines */}
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2E4D64] leading-[1.15]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Onde a escuta clínica se transforma em{' '}
            <span className="text-[#F0A26A] italic font-normal underline decoration-[#F5BD67] decoration-wavy decoration-2">
              esperança de vida.
            </span>
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-[#2E4D64]/85 max-w-3xl mx-auto leading-relaxed font-normal">
            Um curso livre de alta formação sobre <strong className="font-semibold text-[#2E4D64]">Estruturas Clínicas na Psicanálise Lacaniana</strong>, 
            ministrado por 8 grandes referências da <span className="font-semibold text-[#2E4D64]">EBP</span> e <span className="font-semibold text-[#2E4D64]">AMP</span>. 
            Uma mobilização coletiva em prol do tratamento oncológico de alta complexidade do nosso amigo e colega Joel.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <a
              href="#inscricao"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold uppercase tracking-wider text-white bg-[#2E4D64] hover:bg-[#22394a] rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <BookOpen className="w-5 h-5 text-[#F5BD67]" />
              <span>Garantir Vaga no Curso (Kiwify)</span>
            </a>

            <a
              href={CAMPAIGN_META.vakinhaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-bold uppercase tracking-wider text-[#5F7666] bg-white border-2 border-[#5F7666]/30 hover:border-[#5F7666] hover:bg-[#5F7666]/5 rounded-xl transition-all shadow-xs"
            >
              <Heart className="w-5 h-5 text-[#5F7666] fill-current" />
              <span>Apoiar na Vakinha Oficial</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>

            <button
              onClick={onOpenShareModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-semibold uppercase tracking-wider text-[#2E4D64] bg-white/80 hover:bg-white border border-[#2E4D64]/20 rounded-xl transition-all shadow-xs"
            >
              <Share2 className="w-4 h-4 text-[#F0A26A]" />
              <span>Compartilhar</span>
            </button>
          </div>
        </div>

        {/* Campaign Progress Card */}
        <div className="mt-12 max-w-4xl mx-auto bg-white/90 backdrop-blur-sm border border-[#2E4D64]/15 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#2E4D64]/10">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#5F7666] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#5F7666]">
                  Mobilização Solidária Ativa
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#2E4D64] mt-1" style={{ fontFamily: 'var(--font-serif)' }}>
                Meta Financeira do Tratamento
              </h2>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs font-medium text-[#2E4D64]/70 uppercase tracking-wider block">
                Valor Total Necessário
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#2E4D64]">
                R$ 570.000,00
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#2E4D64]/80 mb-2">
              <span>Arrecadação combinada (Inscrições do Curso + Doações na Vakinha)</span>
              <span className="font-bold text-[#2E4D64]">{percentage}% da meta</span>
            </div>
            <div className="w-full h-3.5 bg-[#F1EEE7] rounded-full overflow-hidden p-0.5 border border-[#2E4D64]/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2E4D64] via-[#5F7666] to-[#F0A26A] transition-all duration-1000 ease-out shadow-xs"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          {/* 3 Medical Milestones Supported */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-4 border-t border-[#2E4D64]/10">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F1EEE7]/50 border border-[#2E4D64]/10">
              <span className="w-6 h-6 rounded-full bg-[#2E4D64] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                1
              </span>
              <div>
                <p className="text-xs font-bold text-[#2E4D64] uppercase tracking-wider">Etapa 1</p>
                <p className="text-sm font-semibold text-[#2E4D64]">Quimioterapia em Altas Doses</p>
                <p className="text-xs text-[#2E4D64]/70 mt-0.5">Ciclos intensivos preparatórios</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F1EEE7]/50 border border-[#2E4D64]/10">
              <span className="w-6 h-6 rounded-full bg-[#5F7666] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                2
              </span>
              <div>
                <p className="text-xs font-bold text-[#5F7666] uppercase tracking-wider">Etapa 2</p>
                <p className="text-sm font-semibold text-[#2E4D64]">Transplante Autólogo</p>
                <p className="text-xs text-[#2E4D64]/70 mt-0.5">Células-tronco hematopoiéticas</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F1EEE7]/50 border border-[#2E4D64]/10">
              <span className="w-6 h-6 rounded-full bg-[#F0A26A] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                3
              </span>
              <div>
                <p className="text-xs font-bold text-[#B85717] uppercase tracking-wider">Etapa 3</p>
                <p className="text-sm font-semibold text-[#2E4D64]">Cirurgia Oncológica</p>
                <p className="text-xs text-[#2E4D64]/70 mt-0.5">Em centro de referência especializado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Highlights Row */}
        <div className="mt-8 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3.5 rounded-xl bg-white/60 border border-[#2E4D64]/10">
            <span className="text-2xl font-bold text-[#2E4D64] block">8</span>
            <span className="text-xs font-medium text-[#2E4D64]/75">Aulas Temáticas ao Vivo</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white/60 border border-[#2E4D64]/10">
            <span className="text-2xl font-bold text-[#5F7666] block">EBP & AMP</span>
            <span className="text-xs font-medium text-[#2E4D64]/75">Professores Renomados</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white/60 border border-[#2E4D64]/10">
            <span className="text-2xl font-bold text-[#F0A26A] block">20h</span>
            <span className="text-xs font-medium text-[#2E4D64]/75">Carga Horária & Certificado</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white/60 border border-[#2E4D64]/10">
            <span className="text-2xl font-bold text-[#2E4D64] block">1 Ano</span>
            <span className="text-xs font-medium text-[#2E4D64]/75">Acesso Integral às Gravações</span>
          </div>
        </div>
      </div>
    </section>
  );
};
