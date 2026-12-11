import { useLayoutEffect, useRef, type DependencyList, type RefObject } from 'react';
import { gsap, isTouchDevice } from '../lib/gsap';
import type { Cleanup } from '../lib/animations';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export interface MotionEnv {
  scope: HTMLElement;
  reduced: boolean;
  touch: boolean;
}

/**
 * Corre `setup` dentro de un gsap.context acotado a `scopeRef`. Al desmontar o
 * al cambiar las dependencias, ctx.revert() deshace tweens, ScrollTriggers y
 * SplitText creados adentro, y se ejecutan los cleanups que devuelva `setup`.
 *
 * Si `setup` falla a mitad de camino se revierte todo: un error de animación
 * nunca deja contenido oculto.
 */
export function useGsapContext(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (env: MotionEnv) => Cleanup[] | void,
  deps: DependencyList = []
): void {
  const reduced = usePrefersReducedMotion();
  const setupRef = useRef(setup);
  setupRef.current = setup;

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    let cleanups: Cleanup[] = [];
    let failed = false;
    const ctx = gsap.context(() => {
      try {
        cleanups = setupRef.current({ scope, reduced, touch: isTouchDevice() }) ?? [];
      } catch (error) {
        failed = true;
        console.error('[atlas] animación desactivada en este bloque:', error);
      }
    }, scope);

    if (failed) {
      ctx.revert();
      cleanups.forEach((fn) => fn());
      return;
    }

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
}
