import React, { useState } from 'react';
import { TIMELINE_DATA, CAMPAIGN_META } from '../data/campaignData';
import { Heart, ArrowUpRight, Share2, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import fotoJoel1 from '../assets/images/foto-joel-001.jpeg';
import fotoJoel2 from '../assets/images/foto-joel-002.jpeg';
import fotoJoel3 from '../assets/images/foto-joel-003.jpeg';
import fotoJoel4 from '../assets/images/foto-joel-004.jpeg';
import fotoJoel5 from '../assets/images/foto-joel-005.jpeg';

interface StorySectionProps {
  onOpenShareModal: () => void;
}

const JOEL_PHOTOS = [
  { src: fotoJoel1, label: 'Joel' },
  { src: fotoJoel2, label: 'Joel com amigos' },
  { src: fotoJoel3, label: 'Momento de união' },
  { src: fotoJoel4, label: 'Joel' },
  { src: fotoJoel5, label: 'Juntos pelo Joel' },
];

export const StorySection: React.FC<StorySectionProps> = ({ onOpenShareModal }) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  return (
    <section id="historia" className="py-20 bg-white border-y border-[#2E4D64]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#5F7666]/10 text-[#5F7666] mb-3">
            Narrativa Humana
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] tracking-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            A história do Joel e a urgência de uma batalha pela vida
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#2E4D64]/80 leading-relaxed">
            Uma jornada de coragem, escuta e resiliência que convoca a força do afeto e da solidariedade de nossa comunidade.
          </p>
        </div>

        {/* Story Grid: Portrait + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual Column: Portrait with warm editorial frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Decorative accent layers */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-[#99AA98]/20 -z-10 transform -rotate-1" />
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl bg-[#F0A26A]/20 -z-10 transform rotate-2" />

              <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-[#F1EEE7]">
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
                  <p
                    className="text-lg font-medium italic mt-0.5"
                    style={{ fontFamily: 'var(--font-handwriting), cursive' }}
                  >
                    “Cada contribuição é uma oportunidade real de continuar lutando pela vida.”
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

              {/* Solidarity Quote Badge */}
              <div className="mt-6 p-4 rounded-xl bg-[#F1EEE7] border border-[#2E4D64]/10 text-center">
                <p className="text-xs font-medium text-[#2E4D64]/75">
                  Meta urgente para viabilizar quimioterapia de alta dose, transplante e cirurgia:
                </p>
                <p className="text-2xl font-extrabold text-[#2E4D64] mt-0.5">
                  R$ 570.000,00
                </p>
              </div>
            </div>
          </div>

          {/* Text Narrative Column */}
          <div className="lg:col-span-7 space-y-6 text-[#1C2D3A]/90">
            <div className="prose prose-lg max-w-none text-[#1C2D3A]/85 space-y-4 leading-relaxed">
              <p className="text-lg sm:text-xl font-medium text-[#2E4D64] leading-relaxed">
                Joel está enfrentando uma das batalhas mais difíceis de sua trajetória. Em novembro de 2022, 
                recebeu o diagnóstico inicial de câncer. Passou com prontidão por procedimento cirúrgico e, desde então, 
                vinha realizando acompanhamento médico rigoroso, mantendo-se em remissão e seguindo com suas atividades 
                clínicas e de cuidado.
              </p>

              <p>
                No início deste ano, no entanto, exames de controle revelaram uma evolução inesperada da doença, 
                com o surgimento de metástase. Diante desse novo e grave quadro, foi necessário iniciar imediatamente 
                um protocolo de quimioterapia.
              </p>

              <div className="p-4 sm:p-5 rounded-xl bg-[#F0A26A]/10 border-l-4 border-[#F0A26A] my-4">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-[#B85717] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#B85717]">
                      A Urgência do Momento Atual
                    </h3>
                    <p className="text-sm sm:text-base text-[#1C2D3A]/90 mt-1 leading-normal">
                      Infelizmente, houve <strong>progressão precoce da doença</strong> após a quimioterapia convencional. 
                      A equipe médica especializada indicou que é fundamental avançar imediatamente para uma etapa ainda mais 
                      intensa e decisiva do tratamento.
                    </p>
                  </div>
                </div>
              </div>

              <p>
                A junta médica indicou <strong className="text-[#2E4D64]">quimioterapia em altas doses</strong>, 
                seguida de <strong className="text-[#2E4D64]">transplante autólogo de células-tronco</strong> e, 
                posteriormente, uma <strong className="text-[#2E4D64]">cirurgia de alta complexidade</strong>. 
                Esse tratamento precisa ser realizado obrigatoriamente em um centro de referência onco-hematológico especializado, 
                que disponha de toda a infraestrutura hospitalar e tecnológica necessária para garantir a segurança desse procedimento.
              </p>

              <p className="font-medium text-[#2E4D64]">
                Para conseguir viabilizar essa etapa crucial, é necessário arrecadar{' '}
                <span className="text-xl font-extrabold text-[#B85717] bg-[#F5BD67]/20 px-2 py-0.5 rounded">
                  R$ 570.000,00
                </span>
                . Cada contribuição, independentemente do valor, representa muito: é a chance concreta de continuar o tratamento e seguir lutando pela vida.
              </p>
            </div>

            {/* Direct Action Buttons for Joel's cause */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={CAMPAIGN_META.vakinhaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-white bg-[#5F7666] hover:bg-[#4d6153] shadow-sm transition-all"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>Contribuir na Vakinha Online</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenShareModal}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold uppercase tracking-wider text-[#2E4D64] bg-[#F1EEE7] hover:bg-[#e6e2d8] border border-[#2E4D64]/15 transition-all"
              >
                <Share2 className="w-4 h-4 text-[#F0A26A]" />
                <span>Compartilhar Campanha</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chronological Journey / Timeline */}
        <div className="mt-20 pt-16 border-t border-[#2E4D64]/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E4D64]/70">
              Linha do Tempo
            </span>
            <h3
              className="text-2xl sm:text-3xl font-bold text-[#2E4D64] mt-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              As etapas da jornada médica
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {TIMELINE_DATA.map((milestone, idx) => (
              <div
                key={idx}
                className={`relative p-6 rounded-2xl transition-all border ${
                  milestone.status === 'present'
                    ? 'bg-[#F0A26A]/10 border-[#F0A26A]/40 ring-2 ring-[#F0A26A]/20'
                    : milestone.status === 'goal'
                    ? 'bg-[#2E4D64]/5 border-[#2E4D64]/30'
                    : 'bg-[#F1EEE7]/60 border-[#2E4D64]/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2E4D64]">
                    {milestone.period}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      milestone.status === 'present'
                        ? 'bg-[#F0A26A] text-white'
                        : milestone.status === 'goal'
                        ? 'bg-[#2E4D64] text-white'
                        : 'bg-[#5F7666]/20 text-[#5F7666]'
                    }`}
                  >
                    {milestone.badge}
                  </span>
                </div>

                <h4 className="text-base font-bold text-[#2E4D64] mb-2 leading-snug">
                  {milestone.title}
                </h4>

                <p className="text-xs sm:text-sm text-[#1C2D3A]/80 leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
