import React, { useRef } from 'react';
import { useScrollAnimations } from '../hooks/useScrollAnimations';

/**
 * Scope de animaciones de una página. App lo monta con key = pathname, así que
 * cada cambio de ruta desmonta el anterior y su gsap.context se revierte entero.
 */
export const AnimatedPage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  useScrollAnimations(ref);
  return (
    <div ref={ref} data-anim-scope="">
      {children}
    </div>
  );
};

/**
 * Fallback mínimo mientras carga el chunk de una ruta. Ocupa toda la pantalla
 * para que el footer arranque fuera de vista y no "salte" al llegar la página.
 */
export const PageFallback: React.FC = () => (
  <div
    role="status"
    className="px-gutter-md md:px-page-margin py-section min-h-[100svh] flex items-start"
  >
    <span className="font-label text-label-md uppercase text-muted">
      <span className="text-accent-ink">+</span> CARGANDO ÍNDICE…
    </span>
  </div>
);
