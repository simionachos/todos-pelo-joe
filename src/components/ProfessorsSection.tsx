import React from 'react';
import { LECTURES_DATA } from '../data/campaignData';
import { GraduationCap, BookOpen, Instagram, Award, Sparkles } from 'lucide-react';

export const ProfessorsSection: React.FC = () => {
  return (
    <section id="professores" className="py-20 sm:py-24 bg-white border-b border-[#2E4D64]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#2E4D64] bg-[#2E4D64]/10 mb-4">
            <GraduationCap className="w-3.5 h-3.5 text-[#F0A26A]" />
            Corpo Docente de Referência
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Professores
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#2E4D64]/80">
            Grandes psicanalistas reunidos em uma causa comum de transmissão do saber e solidariedade ativa.
          </p>
          <div className="w-20 h-1 bg-[#F0A26A] mx-auto mt-4 rounded-full" />
        </div>

        {/* Professors Grid (9 professors) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LECTURES_DATA.map((lecture, index) => (
            <div
              key={lecture.id}
              className="bg-[#F1EEE7]/40 rounded-3xl p-6 sm:p-7 border border-[#2E4D64]/12 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header: Photo, Name and Title */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden shadow-sm shrink-0 border-2 border-white bg-[#F1EEE7]">
                    {lecture.photoUrl ? (
                      <img
                        src={lecture.photoUrl}
                        alt={lecture.speakerName}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center font-bold text-white text-xl"
                        style={{ backgroundColor: lecture.colorAccent }}
                      >
                        {lecture.speakerName
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')}
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F7666] block mb-1">
                      Aula {index + 1} • {lecture.displayDate}
                    </span>
                    <h3 className="text-xl font-bold text-[#2E4D64] leading-snug">
                      {lecture.speakerName}
                    </h3>
                    <p className="text-xs font-medium text-[#2E4D64]/75 mt-0.5 leading-snug">
                      {lecture.speakerTitle}
                    </p>
                  </div>
                </div>

                {/* Lecture Topic Badge */}
                <div className="mb-4 p-3 rounded-xl bg-white border border-[#2E4D64]/10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#F0A26A] block mb-1">
                    Tema da Aula
                  </span>
                  <p className="text-sm font-bold text-[#2E4D64] leading-snug">
                    {lecture.topic}
                  </p>
                </div>

                {/* Speaker Bio */}
                <p className="text-xs sm:text-sm text-[#2E4D64]/80 leading-relaxed mb-4 whitespace-pre-line">
                  {lecture.bio}
                </p>

                {/* Published Books if any */}
                {lecture.books && lecture.books.length > 0 && (
                  <div className="mb-4 pt-3 border-t border-[#2E4D64]/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F7666] flex items-center gap-1 mb-1.5">
                      <BookOpen className="w-3 h-3 text-[#5F7666]" />
                      Livros e Publicações
                    </span>
                    <ul className="text-xs text-[#2E4D64]/75 space-y-0.5">
                      {lecture.books.slice(0, 3).map((book, bIdx) => (
                        <li key={bIdx} className="italic truncate">
                          • {book}
                        </li>
                      ))}
                      {lecture.books.length > 3 && (
                        <li className="text-[11px] text-[#2E4D64]/50">
                          + outros {lecture.books.length - 3} títulos
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>

              {/* Footer: Instagram link if available and Affiliation */}
              <div className="pt-3 border-t border-[#2E4D64]/10 flex items-center justify-between text-xs mt-2">
                {lecture.instagramUrl ? (
                  <a
                    href={lecture.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#5F7666] hover:text-[#2E4D64] transition-colors font-medium"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#F0A26A]" />
                    <span>{lecture.instagramHandle || 'Instagram'}</span>
                  </a>
                ) : (
                  <span className="text-[#2E4D64]/40 text-[11px] italic">
                    Docente Convidada
                  </span>
                )}

                <span className="text-[11px] font-semibold text-[#5F7666]">
                  {lecture.speakerTitle.includes('EBP') ? 'EBP / AMP' : 'Confirmado'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
