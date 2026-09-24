/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyStudySection } from './components/WhyStudySection';
import { ScheduleSection } from './components/ScheduleSection';
import { TargetAudienceSection } from './components/TargetAudienceSection';
import { ProfessorsSection } from './components/ProfessorsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { CauseSection } from './components/CauseSection';
import { InvestmentSection } from './components/InvestmentSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ShareModal } from './components/ShareModal';
import { CAMPAIGN_META } from './data/campaignData';
import { Lock, Heart } from 'lucide-react';

export default function App() {
  const [shareModalOpen, setShareModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EEE7] font-sans text-[#1C2D3A] selection:bg-[#F0A26A]/30 selection:text-[#2E4D64]">
      {/* Navigation Header */}
      <Header onOpenShareModal={() => setShareModalOpen(true)} />

      {/* Main Landing Page Structure strictly according to the outline */}
      <main className="flex-1">
        {/* 1. Hero / primeira dobra */}
        <Hero onOpenShareModal={() => setShareModalOpen(true)} />

        {/* 2. Por que estudar estruturas clínicas? */}
        <WhyStudySection />

        {/* 3. O que será estudado */}
        <ScheduleSection />

        {/* 4. Para quem é o Curso Livre */}
        <TargetAudienceSection />

        {/* 5. Professores */}
        <ProfessorsSection />

        {/* 6. Como funciona */}
        <HowItWorksSection />

        {/* 7. Causa 'Todos pelo Joe' */}
        <CauseSection onOpenShareModal={() => setShareModalOpen(true)} />

        {/* 8 & 9. Investimento & Garantia */}
        <InvestmentSection />

        {/* 10. FAQ */}
        <FaqSection />

        {/* 11. CTA final (CHAMADA PARA AÇÃO - resumo e um chamado) */}
        <FinalCtaSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Social & WhatsApp Share Modal */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      {/* Mobile Sticky Quick Action Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F1EEE7]/95 backdrop-blur-md border-t border-[#2E4D64]/15 p-3 flex items-center gap-2.5 shadow-lg">
        <a
          href={CAMPAIGN_META.vakinhaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#5F7666] bg-white border border-[#5F7666]/30 shadow-2xs"
        >
          <Heart className="w-4 h-4 fill-current text-[#5F7666]" />
          <span>Vakinha</span>
        </a>

        <a
          href={CAMPAIGN_META.kiwifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#2E4D64] shadow-xs"
        >
          <Lock className="w-4 h-4 text-[#F5BD67]" />
          <span>INSCREVER-ME</span>
        </a>
      </div>
    </div>
  );
}
