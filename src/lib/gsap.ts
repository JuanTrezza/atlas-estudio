import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Un único punto de registro: cualquier módulo que anime importa desde acá.
gsap.registerPlugin(ScrollTrigger, SplitText);

// La app decide el scroll en cada cambio de ruta (src/lib/scroll.ts). Sin esto,
// al recargar el navegador restaura la posición antes de que llegue el contenido
// lazy y el footer "salta". Se fija vía ScrollTrigger porque él guarda y
// restaura history.scrollRestoration en cada refresh().
ScrollTrigger.clearScrollMemory('manual');

export { gsap, ScrollTrigger, SplitText };

// Diagnóstico: con ?debug-motion en la URL se puede consultar desde la consola
// cuántos ScrollTriggers hay vivos (para detectar fugas). No hace nada si no.
if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug-motion')) {
  (window as unknown as { __atlasMotion: unknown }).__atlasMotion = {
    count: () => ScrollTrigger.getAll().length,
    ScrollTrigger,
  };
}

/** Curva de salida del sistema: rápida al inicio, frenado largo. */
export const EASE_OUT = 'expo.out';

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Pantallas táctiles o sin hover real: se reducen las animaciones de hover. */
export function isTouchDevice(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: none), (pointer: coarse)').matches
  );
}
