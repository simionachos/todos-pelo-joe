import React from 'react';
import { Logo } from './Logo';
import { Heart, BookOpen, ExternalLink, ShieldCheck, Mail, ArrowUp } from 'lucide-react';
import { CAMPAIGN_META } from '../data/campaignData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2E4D64] text-white pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white/10 p-4 rounded-2xl inline-block backdrop-blur-xs">
              <Logo variant="horizontal" lightMode={true} />
            </div>

            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              Uma iniciativa solidária que reúne psicanalistas da Escola Brasileira de Psicanálise (EBP) 
              e da Associação Mundial de Psicanálise (AMP) para transformar transmissão clínica em suporte vital 
              ao tratamento do Joel.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#F5BD67]">
              <Heart className="w-4 h-4 fill-current text-[#F0A26A]" />
              <span className="font-semibold tracking-wide">
                Mais pessoas, mais possibilidades, mais vida.
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5BD67]">
              Acesso Rápido
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a href="#causa" className="hover:text-white transition-colors">
                  A Causa Solidária
                </a>
              </li>
              <li>
                <a href="#historia" className="hover:text-white transition-colors">
                  História de Joel
                </a>
              </li>
              <li>
                <a href="#curso" className="hover:text-white transition-colors">
                  Grade Curricular e Metodologia
                </a>
              </li>
              <li>
                <a href="#professores" className="hover:text-white transition-colors">
                  Corpo Docente (EBP / AMP)
                </a>
              </li>
              <li>
                <a href="#inscricao" className="hover:text-white transition-colors">
                  Inscrição no Curso (Kiwify)
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Channels & Transparency Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5BD67]">
              Canais Oficiais da Campanha
            </h4>
            
            <div className="space-y-2.5">
              <a
                href={CAMPAIGN_META.kiwifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm group"
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4 text-[#F5BD67]" />
                  <span>Inscrição no Curso (Kiwify)</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>

              <a
                href={CAMPAIGN_META.vakinhaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm group"
              >
                <div className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-[#F0A26A] fill-current" />
                  <span>Campanha Vakinha Online</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>
            </div>

            <p className="text-xs text-white/60 leading-relaxed">
              Meta do tratamento: <strong>R$ 570.000,00</strong> destinado à quimioterapia em altas doses, transplante autólogo de medula/células-tronco e cirurgia oncológica em centro de referência.
            </p>
          </div>
        </div>

        {/* Bottom copyright & Back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} Todos pelo Joe. Campanha solidária sem fins lucrativos organizada pela comunidade psicanalítica.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Voltar ao topo</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
