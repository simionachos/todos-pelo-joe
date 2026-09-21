import React, { useState } from 'react';
import { CAMPAIGN_META } from '../data/campaignData';
import {
  CheckCircle2,
  Heart,
  BookOpen,
  ArrowUpRight,
  ShieldCheck,
  Copy,
  Check,
  Share2,
  QrCode,
  Sparkles,
  CreditCard
} from 'lucide-react';

interface CheckoutSectionProps {
  onOpenShareModal: () => void;
}

export const CheckoutSection: React.FC<CheckoutSectionProps> = ({ onOpenShareModal }) => {
  const [copiedPix, setCopiedPix] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(CAMPAIGN_META.pixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
  };

  return (
    <section id="inscricao" className="py-20 bg-white border-y border-[#2E4D64]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#F0A26A]/15 text-[#B85717] mb-3">
            Inscrição Solidária & Apoio
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] tracking-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Como participar e apoiar a causa
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#2E4D64]/80 leading-relaxed">
            Você pode participar garantindo sua vaga no curso de psicanálise ou contribuindo 
            diretamente com qualquer valor na campanha da Vakinha.
          </p>
        </div>

        {/* Two Pillars Grid: Course via Kiwify vs Direct Vakinha Donation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Column 1: Course via Kiwify (Featured Card) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#F1EEE7]/50 rounded-3xl p-7 sm:p-10 border-2 border-[#2E4D64]/20 shadow-sm relative overflow-hidden">
            {/* Top Badge */}
            <div className="absolute top-0 right-0 bg-[#2E4D64] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-5 rounded-bl-2xl">
              Curso Solidário Oficial
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#5F7666]">
                Formação Completa • 20 Horas
              </span>
              <h3
                className="text-2xl sm:text-3xl font-bold text-[#2E4D64] mt-1"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Inscrição no Curso Estruturas Clínicas
              </h3>
              <p className="text-sm sm:text-base text-[#1C2D3A]/80 mt-2 leading-relaxed">
                Acesso integral a todas as 8 aulas com transmissão ao vivo e disponibilidade das gravações 
                durante 1 ano. 100% da receita líquida é revertida para custear o tratamento do Joel.
              </p>

              {/* Course Inclusions List */}
              <div className="mt-6 space-y-3">
                {[
                  '8 Encontros magnos com psicanalistas membros da EBP e AMP',
                  'Aulas ao vivo com 30 minutos de debate e perguntas abertas',
                  'Acesso a todas as gravações por 1 ano para rever quando quiser',
                  'Certificado de extensão universitária/formação continuada (20h)',
                  'Participação no lançamento do livro "Conversa de Louco" com sorteio',
                  'Plataforma segura com acesso imediato após a confirmação',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#5F7666] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#1C2D3A]/90 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing & Kiwify CTA */}
            <div className="mt-8 pt-6 border-t border-[#2E4D64]/10">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                <div>
                  <span className="text-xs text-[#2E4D64]/70 uppercase tracking-wider block font-semibold">
                    Valor Solidário de Inscrição
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#2E4D64]">
                      {CAMPAIGN_META.coursePrice}
                    </span>
                    <span className="text-xs sm:text-sm text-[#2E4D64]/70">
                      ou até {CAMPAIGN_META.installmentPrice}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#5F7666] bg-[#5F7666]/10 px-3 py-1 rounded-full w-fit">
                  Parcelamento no cartão ou Pix
                </span>
              </div>

              <a
                href={CAMPAIGN_META.kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl text-base font-bold uppercase tracking-wider text-white bg-[#2E4D64] hover:bg-[#203646] shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <BookOpen className="w-5 h-5 text-[#F5BD67]" />
                <span>Inscrever-se pelo Kiwify</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <p className="text-[11px] text-center text-[#2E4D64]/70 mt-3 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#5F7666]" />
                Pagamento processado com segurança pela plataforma Kiwify
              </p>
            </div>
          </div>

          {/* Column 2: Direct Vakinha & PIX Donation */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-3xl p-7 sm:p-10 border border-[#2E4D64]/15 shadow-sm">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B85717]">
                Doação Espontânea
              </span>
              <h3
                className="text-2xl sm:text-3xl font-bold text-[#2E4D64] mt-1"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Apoie na Vakinha ou via PIX
              </h3>
              <p className="text-sm text-[#1C2D3A]/80 mt-2 leading-relaxed">
                Se você não puder acompanhar as aulas ou preferir doar outro valor, 
                sua contribuição direta na Vakinha oficial ajuda a aproximar o Joel de cada etapa do tratamento.
              </p>

              {/* Vakinha Direct Button */}
              <div className="mt-6">
                <a
                  href={CAMPAIGN_META.vakinhaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold uppercase tracking-wider text-white bg-[#5F7666] hover:bg-[#4d6153] shadow-sm transition-all"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Doar qualquer valor na Vakinha</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* PIX Key Box */}
              <div className="mt-6 p-4 rounded-2xl bg-[#F1EEE7] border border-[#2E4D64]/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2E4D64] flex items-center gap-1.5">
                    <QrCode className="w-4 h-4 text-[#F0A26A]" />
                    Chave PIX da Campanha:
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-[#5F7666]">
                    Transferência Imediata
                  </span>
                </div>

                <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-[#2E4D64]/15">
                  <code className="text-xs sm:text-sm font-mono font-medium text-[#2E4D64] truncate flex-1 select-all">
                    {CAMPAIGN_META.pixKey}
                  </code>
                  <button
                    onClick={handleCopyPix}
                    className="p-2 rounded-lg bg-[#2E4D64] hover:bg-[#203646] text-white transition-colors shrink-0 flex items-center gap-1 text-xs font-medium"
                    title="Copiar chave PIX"
                  >
                    {copiedPix ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F5BD67]" />
                        <span>Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-[#2E4D64]/70 mt-2">
                  Favorecido: <strong>{CAMPAIGN_META.pixBeneficiary}</strong>
                </p>
              </div>
            </div>

            {/* Share CTA */}
            <div className="mt-8 pt-6 border-t border-[#2E4D64]/10 text-center">
              <p className="text-xs font-semibold text-[#2E4D64]/80 mb-3">
                A multiplicação da mensagem salva vidas:
              </p>
              <button
                onClick={onOpenShareModal}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-[#2E4D64] bg-white hover:bg-[#F1EEE7] border border-[#2E4D64]/20 transition-all shadow-2xs"
              >
                <Share2 className="w-4 h-4 text-[#F0A26A]" />
                <span>Divulgar Campanha no WhatsApp & Redes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
