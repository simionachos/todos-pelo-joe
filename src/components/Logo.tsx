import React from 'react';
import logoHorizontalCor from '../assets/images/logo-horizontal-cor.png';
import logoCor from '../assets/images/logo-cor.png';
import logoHorizontalBranco from '../assets/images/logo-horizontal-branco.png';
import logoBranco from '../assets/images/logo-branco.png';

export type LogoVariant =
  | 'menu'
  | 'horizontal'
  | 'hero'
  | 'full'
  | 'final-blue'
  | 'horizontal-white'
  | 'footer'
  | 'white'
  | 'icon';

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  lightMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
}) => {
  // 1. Logo Menu (horizontal colorido): src/assets/images/logo-horizontal-cor.png
  if (variant === 'menu' || variant === 'horizontal' || variant === 'icon') {
    return (
      <div className={`flex items-center ${className}`}>
        <img
          src={logoHorizontalCor}
          alt="Todos pelo Joe"
          className="h-10 sm:h-12 w-auto object-contain transition-transform hover:scale-[1.02]"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // 2. Logo Final do site / fundo azul (horizontal branco): src/assets/images/logo-horizontal-branco.png
  if (variant === 'final-blue' || variant === 'horizontal-white') {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src={logoHorizontalBranco}
          alt="Todos pelo Joe"
          className="h-14 sm:h-16 md:h-20 w-auto object-contain transition-transform hover:scale-[1.02]"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // 3. Logo Rodapé (vertical branco): src/assets/images/logo-branco.png
  if (variant === 'footer' || variant === 'white') {
    return (
      <div className={`inline-block ${className}`}>
        <img
          src={logoBranco}
          alt="Todos pelo Joe"
          className="h-28 sm:h-36 w-auto object-contain transition-transform hover:scale-[1.02]"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // 4. Logo Começo da página / Hero (vertical colorido): src/assets/images/logo-cor.png
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <img
        src={logoCor}
        alt="Todos pelo Joe"
        className="h-36 sm:h-44 md:h-52 w-auto object-contain drop-shadow-sm transition-transform hover:scale-[1.01]"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export default Logo;
