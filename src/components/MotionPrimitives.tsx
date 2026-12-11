import React from 'react';

/**
 * Primitivas declarativas: solo marcan el DOM. La animación la aplica
 * useScrollAnimations en el scope de la página (ver src/lib/animations.ts).
 * Sin JS, o con prefers-reduced-motion, todo se ve en su estado final.
 */

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
}

/** Bloque que aparece con leve desplazamiento vertical al entrar en pantalla. */
export const TextReveal: React.FC<TextRevealProps> = ({ children, className = '' }) => (
  <div data-anim="fade" className={className}>
    {children}
  </div>
);

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  padZero?: number;
  className?: string;
}

/**
 * Número que cuenta hasta su valor una sola vez al entrar en pantalla. El valor
 * final se renderiza siempre; los lectores de pantalla leen solo ese valor.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  padZero = 0,
  className = '',
}) => {
  const finalText = `${padZero > 0 ? String(target).padStart(padZero, '0') : target}${suffix}`;
  return (
    <span className={className}>
      <span
        aria-hidden="true"
        data-counter=""
        data-target={target}
        data-pad={padZero}
        data-suffix={suffix}
      >
        {finalText}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
};
