import React, { useState } from 'react';
import { CAUSE_DATA, TIMELINE_DATA, CAMPAIGN_META } from '../data/campaignData';
import { Heart, ArrowUpRight, Share2, Copy, Check, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import fotoJoel1 from '../assets/images/foto-joel-001.jpeg';
import fotoJoel2 from '../assets/images/foto-joel-002.jpeg';
import fotoJoel3 from '../assets/images/foto-joel-003.jpeg';
import fotoJoel4 from '../assets/images/foto-joel-004.jpeg';
import fotoJoel5 from '../assets/images/foto-joel-005.jpeg';

interface CauseSectionProps {
  onOpenShareModal: () => void;
}

const JOEL_PHOTOS = [
  { src: fotoJoel1, label: 'Joel' },
  { src: fotoJoel2, label: 'Joel com amigos' },
  { src: fotoJoel3, label: 'Momento de união' },
  { src: fotoJoel4, label: 'Joel' },
  { src: fotoJoel5, label: 'Juntos pelo Joel' },
];

export const CauseSection: React.FC<CauseSectionProps> = ({ onOpenShareModal }) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [pixCopied, setPixCopied] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(CAMPAIGN_META.pixKey);
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 2500);
  };

  return (
    <section id="causa" className="py-20 sm:py-24 bg-[#F1EEE7] border-b border-[#2E4D64]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#B85717] bg-[#F0A26A]/15 mb-4">
            <Heart className="w-3.5 h-3.5 fill-current text-[#F0A26A]" />
            {CAUSE_DATA.title}
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {CAUSE_DATA.headline}
          </h2>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Text Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#2E4D64]/90 leading-relaxed bg-white rounded-3xl p-8 sm:p-10 border border-[#2E4D64]/12 shadow-sm">
            {CAUSE_DATA.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={idx === 0 || idx === 2 ? 'font-semibold text-[#2E4D64] text-lg sm:text-xl' : ''}
              >
                {para}
              </p>
            ))}

            {/* Direct Actions inside Cause */}
            <div className="pt-6 border-t border-[#2E4D64]/10 flex flex-wrap items-center gap-3">
              <a
                href={CAMPAIGN_META.vakinhaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-[#5F7666] hover:bg-[#4d6153] transition-all shadow-xs"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>Doar na Vakinha Oficial</span>
                <ArrowUpRight className="w-4 h-4 opacity-75" />
              </a>

              <button
                onClick={handleCopyPix}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-[#2E4D64] bg-[#F1EEE7] hover:bg-white border border-[#2E4D64]/20 transition-all shadow-2xs"
              >
                {pixCopied ? <Check className="w-4 h-4 text-[#5F7666]" /> : <Copy className="w-4 h-4 text-[#F0A26A]" />}
                <span>{pixCopied ? 'Chave PIX Copiada!' : 'Copiar Chave PIX'}</span>
              </button>

              <button
                onClick={onOpenShareModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-[#2E4D64] bg-white border border-[#2E4D64]/20 hover:bg-[#F1EEE7] transition-all shadow-2xs"
              >
                <Share2 className="w-4 h-4 text-[#F0A26A]" />
                <span>Compartilhar</span>
              </button>
            </div>
          </div>

          {/* Photos & Medical Urgency (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Active Photo Box */}
            <div className="bg-white rounded-3xl p-4 border border-[#2E4D64]/12 shadow-sm">
              <div className="relative rounded-2xl overflow-hidden shadow-inner border-2 border-white bg-[#F1EEE7]">
                <img
                  src={JOEL_PHOTOS[selectedPhotoIndex].src}
                  alt={JOEL_PHOTOS[selectedPhotoIndex].label}
                  className="w-full h-80 sm:h-96 object-cover object-top transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E4D64]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#F5BD67]">
                    Joel • Psicanalista & Amigo
                  </p>
                  <p className="text-sm font-medium mt-1">
                    {JOEL_PHOTOS[selectedPhotoIndex].label}
                  </p>
                </div>
              </div>

              {/* Photo Thumbnails */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {JOEL_PHOTOS.map((photo, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPhotoIndex(idx)}
                    className={`relative w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedPhotoIndex === idx
                        ? 'border-[#F0A26A] scale-105 shadow-xs ring-2 ring-[#F0A26A]/30'
                        : 'border-white/80 opacity-70 hover:opacity-100'
                    }`}
                    title={photo.label}
                  >
                    <img
                      src={photo.src}
                      alt={photo.label}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Campaign Meta Card */}
            <div className="bg-[#2E4D64] text-white rounded-3xl p-6 sm:p-7 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5BD67] block mb-1">
                Meta Geral da Campanha
              </span>
              <p className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {CAMPAIGN_META.campaignGoal}
              </p>
              <p className="text-xs text-white/80 leading-relaxed">
                Recurso estimado pela junta médica para custear o tratamento de alta complexidade: quimioterapia em altas doses, transplante autólogo de células-tronco e cirurgia em centro de referência.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline of Joel's Journey */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#2E4D64]/12 shadow-sm">
          <h3
            className="text-2xl sm:text-3xl font-bold text-[#2E4D64] mb-8 text-center"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            A Linha do Tempo do Tratamento
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE_DATA.map((milestone, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border flex flex-col justify-between ${
                  milestone.status === 'present'
                    ? 'bg-[#F0A26A]/10 border-[#F0A26A]/40 ring-1 ring-[#F0A26A]/30'
                    : milestone.status === 'goal'
                    ? 'bg-[#5F7666]/10 border-[#5F7666]/30'
                    : 'bg-[#F1EEE7]/50 border-[#2E4D64]/10'
                }`}
              >
                <div>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md inline-block mb-3 ${
                      milestone.status === 'present'
                        ? 'bg-[#F0A26A] text-white'
                        : milestone.status === 'goal'
                        ? 'bg-[#5F7666] text-white'
                        : 'bg-[#2E4D64]/15 text-[#2E4D64]'
                    }`}
                  >
                    {milestone.badge}
                  </span>
                  <p className="text-xs font-semibold text-[#2E4D64]/60 uppercase tracking-widest">
                    {milestone.period}
                  </p>
                  <h4 className="text-base font-bold text-[#2E4D64] mt-1 mb-2 leading-snug">
                    {milestone.title}
                  </h4>
                  <p className="text-xs text-[#2E4D64]/80 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
