import React from 'react';
import { WHY_STUDY_DATA } from '../data/campaignData';
import { Compass, Sparkles, Brain, ArrowRight } from 'lucide-react';

export const WhyStudySection: React.FC = () => {
  return (
    <section id="por-que-estudar" className="py-20 sm:py-24 bg-white border-b border-[#2E4D64]/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#5F7666] bg-[#5F7666]/10 mb-4">
            <Compass className="w-3.5 h-3.5 text-[#F0A26A]" />
            Fundamentação Clínica
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {WHY_STUDY_DATA.title}
          </h2>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* Core Philosophical Statements */}
        <div className="bg-[#F1EEE7]/70 border border-[#2E4D64]/15 rounded-3xl p-8 sm:p-12 shadow-xs mb-12">
          <div className="space-y-6 text-[#1C2D3A] text-lg sm:text-xl leading-relaxed">
            {WHY_STUDY_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={`${idx === 0 ? 'font-medium text-[#2E4D64]' : 'text-[#2E4D64]/90'}`}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 3 Pillars / Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_STUDY_DATA.highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#2E4D64]/10 shadow-2xs hover:border-[#F0A26A]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#2E4D64]/10 text-[#2E4D64] flex items-center justify-center mb-4 font-bold text-sm">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-[#2E4D64] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#2E4D64]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick CTA anchor to schedule */}
        <div className="mt-12 text-center">
          <a
            href="#conteudo"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#2E4D64] hover:text-[#F0A26A] transition-colors"
          >
            <span>Ver o que será estudado nas 9 aulas</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
