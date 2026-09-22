import React from 'react';
import { TARGET_AUDIENCE_DATA } from '../data/campaignData';
import { Users, CheckCircle, GraduationCap, Sparkles, BookOpen } from 'lucide-react';

export const TargetAudienceSection: React.FC = () => {
  return (
    <section id="para-quem" className="py-20 sm:py-24 bg-[#F1EEE7] relative border-b border-[#2E4D64]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#2E4D64] bg-[#2E4D64]/10 mb-4">
            <Users className="w-3.5 h-3.5 text-[#F0A26A]" />
            Público-Alvo & Propósito
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {TARGET_AUDIENCE_DATA.title}
          </h2>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* Narrative Box */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#2E4D64]/15 shadow-sm mb-10">
          <p className="text-lg sm:text-xl font-medium text-[#2E4D64] leading-relaxed mb-6">
            {TARGET_AUDIENCE_DATA.lead}
          </p>

          <p className="text-base sm:text-lg text-[#2E4D64]/85 leading-relaxed mb-8">
            {TARGET_AUDIENCE_DATA.body}
          </p>

          <div className="p-5 rounded-2xl bg-[#5F7666]/10 border border-[#5F7666]/20 flex items-start gap-4">
            <Sparkles className="w-6 h-6 text-[#F0A26A] shrink-0 mt-0.5" />
            <p className="text-base sm:text-lg font-semibold text-[#2E4D64] italic">
              “{TARGET_AUDIENCE_DATA.conclusion}”
            </p>
          </div>
        </div>

        {/* Audience Bullet Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TARGET_AUDIENCE_DATA.audiences.map((item, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-xs rounded-2xl p-5 border border-[#2E4D64]/10 flex items-start gap-3.5 shadow-2xs hover:border-[#5F7666]/40 transition-colors"
            >
              <div className="w-8 h-8 rounded-xl bg-[#5F7666]/15 text-[#5F7666] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4 text-[#5F7666]" />
              </div>
              <p className="text-sm font-medium text-[#2E4D64] leading-snug">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
