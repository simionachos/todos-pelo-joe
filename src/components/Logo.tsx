import React from 'react';
import logoJoeImage from '../assets/images/logo-joe.jpeg';

interface LogoProps {
  variant?: 'full' | 'horizontal' | 'icon' | 'footer';
  className?: string;
  lightMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
  lightMode = false,
}) => {
  if (variant === 'horizontal' || variant === 'icon') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <img
          src={logoJoeImage}
          alt="Todos pelo Joe - Juntos por mais dias de vida"
          className="h-12 sm:h-14 w-auto object-contain rounded-xl drop-shadow-2xs transition-transform hover:scale-[1.02]"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`inline-block bg-white p-2.5 sm:p-3 rounded-2xl shadow-xs border border-white/20 ${className}`}>
        <img
          src={logoJoeImage}
          alt="Todos pelo Joe - Juntos por mais dias de vida"
          className="h-16 sm:h-20 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Full default variant (used in Hero, central highlights, etc.)
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <img
        src={logoJoeImage}
        alt="Todos pelo Joe - Juntos por mais dias de vida"
        className="w-48 sm:w-56 md:w-64 h-auto object-contain rounded-2xl drop-shadow-sm transition-transform hover:scale-[1.01]"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export default Logo;
