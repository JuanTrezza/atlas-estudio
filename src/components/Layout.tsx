import React, { useEffect, useRef, useState } from 'react';
import { Header } from './Header';
import { Footer, FooterChannel } from './Footer';
import { LegalModal } from './LegalModal';
import { useGsapContext } from '../hooks/useGsapContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { preloadAllRoutes } from '../lib/routes';
import { startSmoothScroll } from '../lib/scroll';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [footerChannel, setFooterChannel] = useState<FooterChannel | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Scroll suave con Lenis, solo si el usuario no pidió movimiento reducido.
  useEffect(() => {
    if (reducedMotion) return;
    return startSmoothScroll();
  }, [reducedMotion]);

  // Las webfonts cambian alturas de línea: recalcular triggers cuando cargan.
  // Después, precargar en segundo plano los chunks de las demás rutas.
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    const idle = window.setTimeout(preloadAllRoutes, 2500);
    return () => {
      cancelled = true;
      window.clearTimeout(idle);
    };
  }, []);

  // Al cargar, la retícula de fondo y las reglas laterales se dibujan de arriba hacia abajo.
  useGsapContext(rootRef, ({ scope, reduced }) => {
    if (reduced) return;
    gsap.from(scope.querySelectorAll('[data-anim="grid-col"]'), {
      scaleY: 0,
      transformOrigin: 'center top',
      duration: 1.6,
      ease: 'expo.inOut',
      stagger: 0.05,
    });
    gsap.from(scope.querySelectorAll('[data-anim="ruler"]'), {
      scaleY: 0,
      transformOrigin: 'center top',
      duration: 1.8,
      ease: 'expo.inOut',
    });
  });

  // Con HashRouter, href="#main-content" cambiaría la ruta: el skip link mueve el foco a mano.
  const skipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById('main-content')?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full bg-surface text-on-surface border-x border-outline flex flex-col"
    >
      {/* Visible 12-Column Swiss Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 px-gutter-md md:px-page-margin"
      >
        <div className="grid grid-cols-12 h-full w-full border-l border-outline-subtle">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} data-anim="grid-col" className="border-r border-outline-subtle h-full" />
          ))}
        </div>
      </div>

      {/* Left Perimeter Ruler */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 z-20 hidden lg:flex flex-col justify-between border-r border-outline-subtle bg-surface"
      >
        <svg data-anim="ruler" className="w-full h-full text-outline" preserveAspectRatio="none">
          <defs>
            <pattern id="ruler-ticks-left" width="16" height="40" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="10" y2="0" stroke="currentColor" strokeWidth="1" />
              <line x1="0" y1="10" x2="4" y2="10" stroke="currentColor" strokeWidth="1" />
              <line x1="0" y1="20" x2="6" y2="20" stroke="currentColor" strokeWidth="1" />
              <line x1="0" y1="30" x2="4" y2="30" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ruler-ticks-left)" />
        </svg>
      </div>

      {/* Right Perimeter Ruler */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-4 z-20 hidden lg:flex flex-col justify-between border-l border-outline-subtle bg-surface"
      >
        <svg data-anim="ruler" className="w-full h-full text-outline" preserveAspectRatio="none">
          <defs>
            <pattern id="ruler-ticks-right" width="16" height="40" patternUnits="userSpaceOnUse">
              <line x1="6" y1="0" x2="16" y2="0" stroke="currentColor" strokeWidth="1" />
              <line x1="12" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="1" />
              <line x1="10" y1="20" x2="16" y2="20" stroke="currentColor" strokeWidth="1" />
              <line x1="12" y1="30" x2="16" y2="30" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ruler-ticks-right)" />
        </svg>
      </div>

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-accent text-on-accent px-gutter-md py-gutter-sm font-label text-label-md uppercase"
      >
        IR AL CONTENIDO PRINCIPAL
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        {children}
      </main>

      <Footer onOpenChannel={setFooterChannel} />
      <LegalModal channel={footerChannel} onClose={() => setFooterChannel(null)} />
    </div>
  );
};
