import React, { useState } from 'react';
import { LECTURES_DATA } from '../data/campaignData';
import { Lecture } from '../types';
import {
  Calendar,
  Clock,
  BookOpen,
  Award,
  Video,
  Instagram,
  CheckCircle2,
  Sparkles,
  Gift,
  ExternalLink,
  Info,
  Layers
} from 'lucide-react';

export const CourseSection: React.FC = () => {
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(LECTURES_DATA[0]);

  return (
    <section id="curso" className="py-20 bg-[#F1EEE7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#2E4D64]/10 text-[#2E4D64] mb-3">
            Formação Clínica Continuada
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E4D64] tracking-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Estruturas Clínicas — Fundamentos da Prática Clínica Lacaniana
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#2E4D64]/80 leading-relaxed">
            Oito encontros temáticos de alta densidade teórica e clínica com referências consagradas 
            da Escola Brasileira de Psicanálise (EBP) e da Associação Mundial de Psicanálise (AMP).
          </p>
        </div>

        {/* Course Methodology & Format Bar */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#2E4D64]/15 mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#2E4D64]/10">
            {/* Period */}
            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:px-3 first:pt-0 first:px-0">
              <div className="w-10 h-10 rounded-xl bg-[#2E4D64]/10 text-[#2E4D64] flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2E4D64]/70">Período</p>
                <p className="text-sm sm:text-base font-bold text-[#2E4D64]">05/10 a 14/12/2026</p>
                <p className="text-xs text-[#2E4D64]/70 mt-0.5">8 encontros semanais</p>
              </div>
            </div>

            {/* Schedule & Timing */}
            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:px-4">
              <div className="w-10 h-10 rounded-xl bg-[#5F7666]/15 text-[#5F7666] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5F7666]">Horário das Aulas</p>
                <p className="text-sm sm:text-base font-bold text-[#2E4D64]">Segundas, 20h às 21h30</p>
                <p className="text-xs text-[#2E4D64]/70 mt-0.5">1h aula + 30m de debate aberto</p>
              </div>
            </div>

            {/* Transmission */}
            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:px-4">
              <div className="w-10 h-10 rounded-xl bg-[#F0A26A]/20 text-[#B85717] flex items-center justify-center shrink-0">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B85717]">Formato</p>
                <p className="text-sm sm:text-base font-bold text-[#2E4D64]">Ao Vivo & Gravado</p>
                <p className="text-xs text-[#2E4D64]/70 mt-0.5">Acesso por 1 ano às gravações</p>
              </div>
            </div>

            {/* Certification */}
            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:px-4">
              <div className="w-10 h-10 rounded-xl bg-[#F5BD67]/25 text-[#925C05] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#925C05]">Certificação</p>
                <p className="text-sm sm:text-base font-bold text-[#2E4D64]">Certificado de 20h</p>
                <p className="text-xs text-[#2E4D64]/70 mt-0.5">Extensão livre continuada</p>
              </div>
            </div>
          </div>

          {/* Exception Notice Banner */}
          <div className="mt-6 pt-5 border-t border-[#2E4D64]/10 flex items-start gap-3 bg-[#F1EEE7]/60 p-3.5 rounded-xl text-xs sm:text-sm text-[#2E4D64]/90">
            <Info className="w-4 h-4 text-[#F0A26A] shrink-0 mt-0.5" />
            <p>
              <strong>*Atenção à exceção de calendário:</strong> A aula de <strong>Ernesto Anzalone</strong> será realizada 
              em <strong>21/11, sábado, às 10h30</strong>, em razão de sua indisponibilidade de agenda nas segundas-feiras. 
              Todas as demais aulas ocorrem regularmente às segundas-feiras às 20h.
            </p>
          </div>
        </div>

        {/* Schedule & Faculty Heading */}
        <div id="professores" className="flex items-center justify-between mb-8 scroll-mt-24">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#5F7666]">
              Cronograma Oficial Completo
            </span>
            <h3
              className="text-2xl sm:text-3xl font-bold text-[#2E4D64] mt-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Grade de Aulas & Corpo Docente
            </h3>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-[#2E4D64]/75 bg-white px-3.5 py-1.5 rounded-full border border-[#2E4D64]/10 shadow-2xs">
            8 Professores Confirmados
          </span>
        </div>

        {/* Lectures List */}
        <div className="space-y-6">
          {LECTURES_DATA.map((lecture, index) => (
            <div
              key={lecture.id}
              className={`bg-white rounded-2xl p-6 sm:p-8 border transition-all shadow-xs hover:shadow-md ${
                lecture.isSpecialEvent
                  ? 'border-[#F0A26A]/40 ring-1 ring-[#F0A26A]/25'
                  : 'border-[#2E4D64]/15'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left meta: Date, Time & Teacher Badge */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2E4D64] text-white">
                      <Calendar className="w-3.5 h-3.5" />
                      {lecture.displayDate}
                    </span>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#5F7666]/15 text-[#5F7666]">
                      <CheckCircle2 className="w-3 h-3" />
                      Confirmado
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#2E4D64]/70 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#F0A26A]" />
                    {lecture.time}
                  </p>

                  {/* Speaker Info */}
                  <div className="pt-2">
                    <div className="flex items-center gap-3">
                      {/* Professor Real Portrait or Stylized Fallback */}
                      {lecture.photoUrl ? (
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden shadow-xs shrink-0 border-2 border-white bg-[#F1EEE7]">
                          <img
                            src={lecture.photoUrl}
                            alt={lecture.speakerName}
                            className="w-full h-full object-cover object-center"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-base shadow-xs shrink-0"
                          style={{ backgroundColor: lecture.colorAccent }}
                        >
                          {lecture.speakerName
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                      )}
                      <div>
                        <h4 className="text-lg font-bold text-[#2E4D64]">
                          {lecture.speakerName}
                        </h4>
                        <p className="text-xs text-[#2E4D64]/75 font-medium">
                          {lecture.speakerTitle}
                        </p>
                      </div>
                    </div>

                    {/* Instagram handle if available */}
                    {lecture.instagramHandle && lecture.instagramUrl && (
                      <a
                        href={lecture.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E4D64]/80 hover:text-[#F0A26A] mt-2.5 transition-colors"
                      >
                        <Instagram className="w-3.5 h-3.5 text-[#F0A26A]" />
                        <span>{lecture.instagramHandle}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right content: Lecture Title, Special Notes, Bio & Books */}
                <div className="lg:col-span-8 space-y-4 lg:border-l lg:border-[#2E4D64]/10 lg:pl-8">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F7666] block mb-1">
                      Aula {index + 1}
                    </span>
                    <h4
                      className="text-xl sm:text-2xl font-bold text-[#2E4D64] leading-snug"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {lecture.topic}
                    </h4>
                  </div>

                  {/* Special Event Box (e.g. Marcelo Veras Book Launch) */}
                  {lecture.isSpecialEvent && (
                    <div className="p-3.5 sm:p-4 rounded-xl bg-[#F5BD67]/20 border border-[#F5BD67]/40 flex items-start gap-3">
                      <Gift className="w-5 h-5 text-[#B85717] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-[#1C2D3A]">
                        <p className="font-bold text-[#B85717] uppercase tracking-wider">
                          Evento Especial Inaugural
                        </p>
                        <p className="mt-0.5">
                          {lecture.specialEventNote}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Saturday Exception Warning for Ernesto */}
                  {lecture.id === 'aula-06' && (
                    <div className="p-3 rounded-xl bg-[#F0A26A]/15 border border-[#F0A26A]/30 flex items-start gap-2.5 text-xs text-[#B85717]">
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                      <p>
                        <strong>Atenção:</strong> Esta aula ocorre no sábado (21/11) às 10h30 da manhã.
                      </p>
                    </div>
                  )}

                  {/* Mini-curriculum */}
                  <div className="text-xs sm:text-sm text-[#1C2D3A]/85 leading-relaxed bg-[#F1EEE7]/40 p-4 rounded-xl border border-[#2E4D64]/5">
                    <p className="font-bold text-[#2E4D64] uppercase tracking-wider text-[11px] mb-1">
                      Mini Currículo:
                    </p>
                    <p>{lecture.bio}</p>
                  </div>

                  {/* Credential Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {lecture.credentials.map((cred, cIdx) => (
                      <span
                        key={cIdx}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#2E4D64]/5 text-[#2E4D64] border border-[#2E4D64]/10"
                      >
                        {cred}
                      </span>
                    ))}
                  </div>

                  {/* Highlight Books if any */}
                  {lecture.books && lecture.books.length > 0 && (
                    <div className="pt-1 flex items-start gap-2 text-xs text-[#2E4D64]/80">
                      <BookOpen className="w-4 h-4 text-[#F0A26A] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-[#2E4D64]">Obras e publicações: </span>
                        <span>{lecture.books.join(' • ')}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to Enroll */}
        <div className="mt-14 p-8 rounded-2xl bg-[#2E4D64] text-white text-center shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0A26A]/10 rounded-full blur-2xl" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#F5BD67]">
              <Sparkles className="w-3.5 h-3.5" />
              Inscrições Abertas no Kiwify
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--font-serif)' }}>
              Garanta sua participação neste encontro de saber e acolhimento
            </h3>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Ao se inscrever, você acessa uma formação ímpar com 8 dos maiores psicanalistas do país e financia 
              diretamente a batalha pela vida do Joel.
            </p>
            <div className="pt-3">
              <a
                href="#inscricao"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm sm:text-base font-bold uppercase tracking-wider text-[#2E4D64] bg-[#F5BD67] hover:bg-[#ffca7a] shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <BookOpen className="w-5 h-5" />
                <span>Quero me inscrever no Curso Solidário</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
