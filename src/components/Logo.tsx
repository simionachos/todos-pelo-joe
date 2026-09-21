import React from 'react';

interface LogoProps {
  variant?: 'full' | 'horizontal' | 'icon';
  className?: string;
  lightMode?: boolean;
}

export const LogoIcon: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Símbolo Todos pelo Joe"
    >
      {/* Sun rays above center head */}
      <line x1="100" y1="14" x2="100" y2="34" stroke="#F5BD67" strokeWidth="6" strokeLinecap="round" />
      <line x1="72" y1="26" x2="84" y2="40" stroke="#F5BD67" strokeWidth="6" strokeLinecap="round" />
      <line x1="128" y1="26" x2="116" y2="40" stroke="#F5BD67" strokeWidth="6" strokeLinecap="round" />

      {/* Center head (Golden Sun) */}
      <circle cx="100" cy="62" r="21" fill="#F5BD67" />

      {/* Center heart body (Warm Orange) */}
      <path
        d="M100 134 C88 122, 60 100, 60 84 C60 74, 69 66, 80 66 C88 66, 96 71, 100 78 C104 71, 112 66, 120 66 C131 66, 140 74, 140 84 C140 100, 112 122, 100 134 Z"
        fill="#F0A26A"
      />

      {/* Left figure head (Azul Profundo #2E4D64) */}
      <circle cx="60" cy="72" r="16" fill="#2E4D64" />

      {/* Left figure embracing body/arm (#2E4D64) */}
      <path
        d="M 48 88 C 30 102, 22 126, 38 148 C 50 164, 72 170, 88 166 C 72 158, 54 146, 50 132 C 46 118, 62 104, 76 96 C 88 88, 86 86, 74 88 C 62 90, 52 86, 48 88 Z"
        fill="#2E4D64"
      />
      {/* Lower cradle left arm reaching right */}
      <path
        d="M 44 116 C 40 142, 66 168, 92 168 C 68 162, 54 146, 54 126 C 54 112, 66 102, 86 110 C 96 114, 94 122, 80 126 C 62 132, 54 136, 44 116 Z"
        fill="#2E4D64"
        opacity="0.1"
      />
      <path
        d="M 40 114 C 36 142, 62 166, 90 166 C 70 160, 54 146, 52 126 C 50 106, 68 96, 92 104 C 76 100, 58 104, 40 114 Z"
        fill="#2E4D64"
      />

      {/* Right figure head (Verde #5F7666) */}
      <circle cx="140" cy="72" r="16" fill="#5F7666" />

      {/* Right figure embracing body/arm (#5F7666) */}
      <path
        d="M 152 88 C 170 102, 178 126, 162 148 C 150 164, 128 170, 112 166 C 128 158, 146 146, 150 132 C 154 118, 138 104, 124 96 C 112 88, 114 86, 126 88 C 138 90, 148 86, 152 88 Z"
        fill="#5F7666"
      />
      <path
        d="M 160 114 C 164 142, 138 166, 110 166 C 130 160, 146 146, 148 126 C 150 106, 132 96, 108 104 C 124 100, 142 104, 160 114 Z"
        fill="#5F7666"
      />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({ variant = 'full', className = '', lightMode = false }) => {
  const textColor = lightMode ? 'text-white' : 'text-[#2E4D64]';
  const subtitleColor = lightMode ? 'text-white/80' : 'text-[#2E4D64]/80';

  if (variant === 'icon') {
    return <LogoIcon className={className || 'w-12 h-12'} />;
  }

  if (variant === 'horizontal') {
    return (
      <div className={`flex items-center gap-3.5 ${className}`}>
        <LogoIcon className="w-12 h-12 shrink-0 drop-shadow-sm" />
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1.5">
            <span className={`text-[13px] font-bold uppercase tracking-[0.22em] ${textColor}`}>
              TODOS PELO
            </span>
            <span
              className="text-[26px] font-bold leading-none text-[#2E4D64] tracking-tight relative"
              style={{ fontFamily: 'var(--font-handwriting), cursive' }}
            >
              Joe
              <svg
                viewBox="0 0 50 12"
                className="absolute -bottom-1.5 left-0 w-full h-2 text-[#F5BD67]"
                fill="none"
              >
                <path
                  d="M 4 3 Q 25 10 46 4"
                  stroke="#F5BD67"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>
          <span className={`text-[9px] font-semibold uppercase tracking-[0.24em] mt-0.5 ${subtitleColor}`}>
            Juntos por mais dias de vida
          </span>
        </div>
      </div>
    );
  }

  // Full vertical lockup (matching page 1 of identity guide)
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <LogoIcon className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-sm" />
      <div className="mt-3 flex flex-col items-center">
        <span className={`text-sm sm:text-base font-bold uppercase tracking-[0.25em] ${textColor}`}>
          TODOS PELO
        </span>
        <div className="relative inline-block my-0.5">
          <span
            className="text-5xl sm:text-6xl font-bold text-[#2E4D64] leading-none"
            style={{ fontFamily: 'var(--font-handwriting), cursive' }}
          >
            Joe
          </span>
          <svg
            viewBox="0 0 60 14"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 text-[#F5BD67]"
            fill="none"
          >
            <path
              d="M 6 4 Q 30 13 54 4"
              stroke="#F5BD67"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] mt-2 ${subtitleColor}`}>
          Juntos por mais dias de vida
        </span>
      </div>
    </div>
  );
};
