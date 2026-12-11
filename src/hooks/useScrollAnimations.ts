import { useEffect, type DependencyList, type RefObject } from 'react';
import {
  countUp,
  drawRules,
  fadeUp,
  marquee,
  revealLines,
  revealOnFocus,
  staggerItems,
  sweepHighlights,
} from '../lib/animations';
import { ScrollTrigger } from '../lib/gsap';
import { useGsapContext } from './useGsapContext';

/**
 * Activa todas las animaciones declaradas con data-anim dentro de un scope
 * (el elemento debe tener data-anim-scope). Con prefers-reduced-motion no crea
 * nada: el contenido queda en su estado final.
 *
 * `deps` permite rearmar el scope cuando cambia su contenido (filtros): se
 * revierte lo anterior, se crea lo nuevo y se recalculan los ScrollTriggers.
 */
export function useScrollAnimations(
  scopeRef: RefObject<HTMLElement | null>,
  deps: DependencyList = []
): void {
  useGsapContext(
    scopeRef,
    ({ scope, reduced, touch }) => {
      if (reduced) return [];
      revealLines(scope);
      fadeUp(scope);
      sweepHighlights(scope);
      drawRules(scope);
      staggerItems(scope);
      return [...countUp(scope), ...marquee(scope, touch), revealOnFocus(scope)];
    },
    deps
  );

  // Tras montar o cambiar el contenido, el alto del documento pudo cambiar.
  useScrollRefresh(deps);
}

/** Solo recalcula ScrollTriggers cuando cambia algo que altera el alto de la página. */
export function useScrollRefresh(deps: DependencyList): void {
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
