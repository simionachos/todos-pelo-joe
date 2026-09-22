import React, { useState } from 'react';
import { X, Copy, Check, MessageCircle, Mail, Share2 } from 'lucide-react';
import { CAMPAIGN_META } from '../data/campaignData';
import logoJoeImage from '../assets/images/logo-joe.jpeg';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://todospelojoe.org.br';

  const shareText = `Olá! Conheça o projeto "Todos pelo Joe": um curso livre de psicanálise lacaniana com 8 professores da EBP e AMP (Marcelo Veras, Marcus André Vieira, Leandro Borges e outros) cuja renda é 100% destinada ao tratamento oncológico de alta complexidade de Joel. Você pode se inscrever no curso ou apoiar na Vakinha online. Saiba mais: ${currentUrl}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const encoded = encodeURIComponent(shareText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent('Curso Solidário de Psicanálise & Campanha Todos pelo Joe');
    const body = encodeURIComponent(
      `Olá,\n\nGostaria de compartilhar com você uma campanha muito especial em prol do nosso amigo e psicanalista Joel, que enfrenta um tratamento médico urgente.\n\nPsicanalistas da EBP e AMP organizaram o curso "Estruturas Clínicas — Fundamentos da Prática Clínica Lacaniana", de 05/10 a 14/12/2026, com 100% da arrecadação revertida para viabilizar as três etapas do tratamento (quimioterapia em altas doses, transplante autólogo de células-tronco e cirurgia).\n\nConheça a grade de aulas e apoie:\n${currentUrl}\n\nJuntos por mais dias de vida!`
    );
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Todos pelo Joe – Curso Solidário de Psicanálise',
        text: shareText,
        url: currentUrl,
      }).catch(() => {});
    } else {
      handleCopyLink();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#2E4D64]/15 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-[#2E4D64]/60 hover:text-[#2E4D64] hover:bg-[#F1EEE7] transition-colors"
          aria-label="Fechar janela"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <img
            src={logoJoeImage}
            alt="Todos pelo Joe"
            className="w-28 sm:w-32 h-auto mx-auto mb-3 object-contain rounded-xl"
            referrerPolicy="no-referrer"
          />
          <h3
            className="text-2xl font-bold text-[#2E4D64]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Multiplique essa corrente
          </h3>
          <p className="text-xs sm:text-sm text-[#2E4D64]/75 mt-1.5">
            O compartilhamento em grupos de estudo, clínicas e redes de amigos faz toda a diferença para alcançarmos a meta do Joel.
          </p>
        </div>

        {/* Share Action Buttons */}
        <div className="space-y-3">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsAppShare}
            className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#1ebd5b] transition-all shadow-xs"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Compartilhar no WhatsApp</span>
          </button>

          {/* Email Button */}
          <button
            onClick={handleEmailShare}
            className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl text-sm font-bold text-[#2E4D64] bg-[#F1EEE7] hover:bg-[#e6e2d8] border border-[#2E4D64]/15 transition-all"
          >
            <Mail className="w-5 h-5 text-[#2E4D64]" />
            <span>Enviar por E-mail</span>
          </button>

          {/* Native Mobile Share if supported */}
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleNativeShare}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-[#5F7666] bg-[#5F7666]/10 hover:bg-[#5F7666]/20 transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Outros Aplicativos do Celular</span>
            </button>
          )}
        </div>

        {/* Copy Link Input */}
        <div className="mt-6 pt-5 border-t border-[#2E4D64]/10">
          <label className="block text-xs font-semibold text-[#2E4D64]/80 uppercase tracking-wider mb-1.5">
            Link Direto da Campanha:
          </label>
          <div className="flex items-center gap-2 p-1.5 rounded-xl border border-[#2E4D64]/20 bg-[#F1EEE7]/50">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="w-full px-2 py-1 text-xs text-[#2E4D64] bg-transparent outline-none truncate font-mono"
            />
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-lg bg-[#2E4D64] hover:bg-[#203646] text-white text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-colors"
            >
              {copied ? (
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
        </div>
      </div>
    </div>
  );
};
