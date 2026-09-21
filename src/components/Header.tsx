import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Heart, BookOpen, Menu, X, Share2, ArrowRight } from 'lucide-react';
import { CAMPAIGN_META } from '../data/campaignData';

interface HeaderProps {
  onOpenShareModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenShareModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'A Causa', href: '#causa' },
    { label: 'Sobre o Joel', href: '#historia' },
    { label: 'O Curso', href: '#curso' },
    { label: 'Professores', href: '#professores' },
    { label: 'Inscrição', href: '#inscricao' },
    { label: 'Dúvidas', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F1EEE7]/95 backdrop-blur-md shadow-sm py-2.5 border-b border-[#2E4D64]/10'
          : 'bg-[#F1EEE7] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="focus:outline-none focus:ring-2 focus:ring-[#2E4D64] rounded-lg transition-transform hover:scale-[1.01]"
          aria-label="Todos pelo Joe - Início"
        >
          <Logo variant="horizontal" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2E4D64]/85 hover:text-[#2E4D64] transition-colors relative group py-1"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F0A26A] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenShareModal}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#2E4D64] bg-white border border-[#2E4D64]/20 hover:border-[#F0A26A] hover:text-[#F0A26A] rounded-full transition-all shadow-xs"
            title="Compartilhar campanha"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Compartilhar</span>
          </button>

          <a
            href={CAMPAIGN_META.vakinhaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#5F7666] bg-[#5F7666]/10 hover:bg-[#5F7666]/20 rounded-full transition-all"
          >
            <Heart className="w-3.5 h-3.5 text-[#5F7666] fill-current" />
            <span>Vakinha</span>
          </a>

          <a
            href="#inscricao"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#2E4D64] hover:bg-[#243E51] rounded-full shadow-sm hover:shadow transition-all"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Garantir Vaga</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenShareModal}
            className="p-2 text-[#2E4D64] hover:bg-[#2E4D64]/10 rounded-full"
            aria-label="Compartilhar"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#2E4D64] hover:bg-[#2E4D64]/10 rounded-lg"
            aria-label="Abrir menu de navegação"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F1EEE7] border-b border-[#2E4D64]/15 px-6 pt-4 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#2E4D64] hover:text-[#F0A26A] py-1 border-b border-[#2E4D64]/10"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href="#inscricao"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold uppercase tracking-wider text-white bg-[#2E4D64] rounded-xl shadow-sm"
            >
              <BookOpen className="w-4 h-4" />
              <span>Inscrever-se no Curso (Kiwify)</span>
            </a>
            <a
              href={CAMPAIGN_META.vakinhaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold uppercase tracking-wider text-[#5F7666] bg-[#5F7666]/15 hover:bg-[#5F7666]/25 rounded-xl"
            >
              <Heart className="w-4 h-4 text-[#5F7666] fill-current" />
              <span>Contribuir na Vakinha Online</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
