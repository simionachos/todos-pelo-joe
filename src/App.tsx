/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { CourseSection } from './components/CourseSection';
import { CheckoutSection } from './components/CheckoutSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ShareModal } from './components/ShareModal';
import { CAMPAIGN_META } from './data/campaignData';
import { BookOpen, Heart } from 'lucide-react';

export default function App() {
  const [shareModalOpen, setShareModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EEE7] font-sans text-[#1C2D3A] selection:bg-[#F0A26A]/30 selection:text-[#2E4D64]">
      {/* Top Navigation Bar */}
      <Header onOpenShareModal={() => setShareModalOpen(true)} />

      {/* Main Landing Content */}
      <main className="flex-1">
        {/* Hero: Headline, Brand & Progress */}
        <Hero onOpenShareModal={() => setShareModalOpen(true)} />

        {/* Narrative: Joel's Story & Journey */}
        <StorySection onOpenShareModal={() => setShareModalOpen(true)} />

        {/* The Course: Curriculum, Faculty & Schedule */}
        <CourseSection />

        {/* Checkout & Donations: Kiwify, Vakinha, PIX */}
        <CheckoutSection onOpenShareModal={() => setShareModalOpen(true)} />

        {/* FAQ: Questions & Transparency */}
        <FaqSection />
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
          href="#inscricao"
          className="flex-1 flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#2E4D64] shadow-xs"
        >
          <BookOpen className="w-4 h-4 text-[#F5BD67]" />
          <span>Curso Kiwify</span>
        </a>
      </div>
    </div>
  );
}
