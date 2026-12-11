import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, type Location } from 'react-router-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { gsap } from '../lib/gsap';
import { preloadRoute } from '../lib/routes';
import { scrollToId, scrollToTop } from '../lib/scroll';

interface RouteTransitionProps {
  children: (location: Location) => React.ReactNode;
}

const COVER_S = 0.24;
const UNCOVER_S = 0.3;
/** Tope de espera por el chunk de la ruta mientras la franja cubre la pantalla. */
const MAX_WAIT_MS = 450;

const delay = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** Si el foco quedó en un elemento que ya no existe, pasa al contenido principal. */
function rescueFocus(): void {
  const active = document.activeElement;
  if (!active || active === document.body || !document.body.contains(active)) {
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }
}

/**
 * Transición entre páginas: una franja acento barre la pantalla (~540 ms en
 * total). La URL y el HashRouter cambian al instante; lo único que se demora es
 * el contenido mostrado (`shown`), que se intercambia con la franja cubriendo.
 * Con prefers-reduced-motion el cambio es inmediato.
 */
export const RouteTransition: React.FC<RouteTransitionProps> = ({ children }) => {
  const location = useLocation();
  const [shown, setShown] = useState<Location>(location);
  const shownRef = useRef<Location>(location);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const coveredRef = useRef(false);
  const firstRender = useRef(true);
  const reduced = usePrefersReducedMotion();

  // 1) Cambió la URL: cubrir, esperar el chunk (con tope) e intercambiar.
  useEffect(() => {
    const current = shownRef.current;
    // Con la URL editada a mano el history.state es null y la key es siempre "default":
    // por eso se compara también la ruta completa, no solo la key.
    if (
      location.key === current.key &&
      location.pathname === current.pathname &&
      location.search === current.search &&
      location.hash === current.hash
    ) {
      return;
    }

    const panel = panelRef.current;
    if (location.pathname === current.pathname || reduced || !panel) {
      // Misma página (cambia solo el state o el ancla) o sin animación.
      if (location.pathname !== current.pathname) scrollToTop();
      setShown(location);
      return;
    }

    let cancelled = false;
    gsap.set(panel, { transformOrigin: 'left center' });
    const cover = gsap.to(panel, { scaleX: 1, duration: COVER_S, ease: 'power3.in', overwrite: true });
    // El tope de tiempo cubre el caso de pestaña en segundo plano (sin rAF).
    const covered = Promise.race([cover.then(() => undefined), delay(COVER_S * 1000 + 150)]);
    const loaded = Promise.race([preloadRoute(location.pathname), delay(MAX_WAIT_MS)]);

    Promise.all([covered, loaded]).then(() => {
      if (cancelled) return;
      coveredRef.current = true;
      scrollToTop(); // con la franja cubriendo: el salto no se ve
      setShown(location);
    });

    return () => {
      cancelled = true;
    };
  }, [location, reduced]);

  // 2) Se mostró la ruta nueva: ancla, foco y destape.
  useLayoutEffect(() => {
    shownRef.current = shown;
    const anchor = decodeURIComponent(shown.hash.slice(1));
    if (anchor) scrollToId(anchor, true);

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    rescueFocus();

    const panel = panelRef.current;
    if (coveredRef.current && panel) {
      coveredRef.current = false;
      gsap.set(panel, { transformOrigin: 'right center' });
      gsap.to(panel, { scaleX: 0, duration: UNCOVER_S, ease: 'power3.out', overwrite: true });
    }
  }, [shown]);

  return (
    <>
      {children(shown)}
      <div
        ref={panelRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[25] bg-accent"
        style={{ transform: 'scaleX(0)' }}
      />
    </>
  );
};
