import React from 'react';
import { LECTURES_DATA } from '../data/campaignData';
import { Calendar, Clock, BookOpen, Sparkles, User, ArrowRight } from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  return (
    <section id="conteudo" className="py-20 sm:py-24 bg-[#F1EEE7] border-b border-[#2E4D64]/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#5F7666] bg-[#5F7666]/10 mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[#F0A26A]" />
            Cronograma & Ementa
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            O que será estudado
          </h2>

          <p className="mt-3 text-lg sm:text-xl font-medium text-[#F0A26A]">
            Para quem quer pensar a clínica — e não apenas aprender conceitos
          </p>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* Schedule List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {LECTURES_DATA.map((lecture, index) => (
            <div
              key={lecture.id}
              className={`rounded-2xl border transition-all p-5 sm:p-6 bg-white shadow-2xs hover:shadow-sm ${
                lecture.isSpecialEvent ? 'border-[#F0A26A]/40 ring-1 ring-[#F0A26A]/20' : 'border-[#2E4D64]/12'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Left: Date Badge + Topic & Speaker */}
                <div className="flex items-start gap-4">
                  {/* Date badge */}
                  <div className="w-16 sm:w-20 py-2.5 rounded-xl bg-[#2E4D64] text-white text-center shrink-0 shadow-2xs">
                    <span className="text-xs uppercase tracking-widest text-[#F5BD67] block font-semibold">
                      Aula {index + 1}
                    </span>
                    <span className="text-lg sm:text-xl font-bold block leading-tight">
                      {lecture.displayDate}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#2E4D64] leading-snug">
                      {lecture.topic}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#2E4D64]/80">
                      <span className="font-semibold text-[#5F7666] flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {lecture.speakerName}
                      </span>
                      <span className="text-[#2E4D64]/40">•</span>
                      <span className="text-xs sm:text-sm text-[#2E4D64]/70">
                        {lecture.speakerTitle}
                      </span>
                    </div>

                    {lecture.specialEventNote && (
                      <div className="mt-2 text-xs font-semibold text-[#B85717] bg-[#F0A26A]/10 px-2.5 py-1 rounded-md inline-block">
                        ★ {lecture.specialEventNote}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Time badge */}
                <div className="sm:text-right shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E4D64]/70 bg-[#F1EEE7] px-3 py-1.5 rounded-lg border border-[#2E4D64]/10">
                    <Clock className="w-3.5 h-3.5 text-[#5F7666]" />
                    {lecture.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick link to Professors section */}
        <div className="mt-12 text-center">
          <a
            href="#professores"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#2E4D64] hover:text-[#F0A26A] transition-colors"
          >
            <span>Conhecer o perfil e trajetória dos 9 professores</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
