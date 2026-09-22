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
            <Logo variant="footer" />

            <p className="text-sm text-white/80 max-w-sm leading-relaxed">
              Uma iniciativa solidária que reúne psicanalistas da Escola Brasileira de Psicanálise (EBP) 
              e da Associação Mundial de Psicanálise (AMP) para transformar transmissão clínica em suporte vital 
              ao tratamento oncológico de Joel.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#F5BD67]">
              <Heart className="w-4 h-4 fill-current text-[#F0A26A]" />
              <span className="font-semibold tracking-wide">
                Aprender também é uma forma de cuidar.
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
                <a href="#por-que-estudar" className="hover:text-white transition-colors">
                  Por que estudar estruturas clínicas?
                </a>
              </li>
              <li>
                <a href="#conteudo" className="hover:text-white transition-colors">
                  O que será estudado (Cronograma)
                </a>
              </li>
              <li>
                <a href="#para-quem" className="hover:text-white transition-colors">
                  Para quem é o Curso Livre
                </a>
              </li>
              <li>
                <a href="#professores" className="hover:text-white transition-colors">
                  Professores (EBP / AMP)
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-white transition-colors">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#causa" className="hover:text-white transition-colors">
                  Causa 'Todos pelo Joe'
                </a>
              </li>
              <li>
                <a href="#investimento" className="hover:text-white transition-colors">
                  Investimento & Garantia
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Perguntas Frequentes (FAQ)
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

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70 space-y-1">
              <p className="font-semibold text-white/90">
                100% dos Recursos Revertidos
              </p>
              <p>
                Toda a renda líquida das inscrições e doações é destinada ao tratamento médico de Joel.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © 2026 Todos pelo Joe • Estruturas Clínicas na Psicanálise Lacaniana. Todos os direitos reservados.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#F5BD67] hover:text-white transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
