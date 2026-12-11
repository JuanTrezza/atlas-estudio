import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

/**
 * Scroll centralizado. Los componentes nunca llaman a window.scrollTo ni a
 * scrollIntoView directamente: pasan por estas funciones, que usan Lenis si
 * está activo y el scroll nativo si no (prefers-reduced-motion).
 */

let lenis: Lenis | null = null;
let lockCount = 0;

/** Altura del header sticky, para que un ancla no quede tapada. */
function headerOffset(): number {
  const header = document.querySelector('header');
  return header ? header.getBoundingClientRect().height : 0;
}

export function startSmoothScroll(): () => void {
  if (lenis) return () => {};

  const instance = new Lenis({
    autoRaf: false,
    duration: 1.1,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    anchors: false,
  });
  lenis = instance;

  // Lenis avanza con el mismo reloj que GSAP y ScrollTrigger se entera de cada frame.
  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  if (lockCount > 0) instance.stop();

  return () => {
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

export function scrollToTop(): void {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Lleva a un ancla por id. Devuelve false si el elemento no existe. */
export function scrollToId(id: string, immediate = false): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  const offset = -headerOffset();
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate, force: true });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'auto' });
  }
  return true;
}

/** Bloquea el scroll de la página (menú mobile, modales). Admite bloqueos anidados. */
export function lockScroll(): () => void {
  lockCount += 1;
  if (lockCount === 1) {
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount -= 1;
    if (lockCount === 0) {
      document.documentElement.style.overflow = '';
      lenis?.start();
    }
  };
}
