import { EASE_OUT, gsap, ScrollTrigger, SplitText } from './gsap';

/**
 * Comportamientos de animación declarados con atributos data-anim en el markup.
 * Cada función se ejecuta DENTRO de un gsap.context (ver useGsapContext), así
 * que todo tween, ScrollTrigger y SplitText que crea se revierte al desmontar.
 *
 * Regla de oro: el estado inicial oculto lo aplica siempre JS (gsap.from/set).
 * Si este código no corre, el contenido se ve completo.
 *
 * Atributos:
 *   data-anim="lines"      titular gigante: revelado por línea desde una máscara
 *   data-anim="fade"       párrafo o bloque: aparición con leve desplazamiento
 *   data-anim="highlight"  frase resaltada: barrido de izquierda a derecha
 *   data-anim="rule-x|y"   regla o línea de grilla: se dibuja con scaleX/scaleY
 *   data-anim="stagger"    contenedor cuyos [data-anim-item] entran escalonados
 *   data-anim="marquee"    pista de marquesina (contiene dos copias del texto)
 *   data-counter           número que cuenta hasta data-target
 *   data-anim-scope        límite de un scope (ver inScope)
 */

/** Cleanups extra (por ejemplo listeners) que el hook ejecuta tras ctx.revert(). */
export type Cleanup = () => void;

/**
 * Inicio de los ScrollTriggers de entrada: cuando el borde superior del
 * elemento cruza `viewportRatio` de la pantalla.
 *  - Lo que empieza dentro de la primera pantalla aparece al cargar (inicio
 *    negativo), aunque quede debajo de esa línea: nunca hay huecos en blanco
 *    en lo primero que se ve.
 *  - Se limita por arriba al scroll máximo, para que un elemento al final de
 *    una página corta no espere un scroll que nunca llega.
 * No se usa clamp() de GSAP porque también fija en 0 los inicios negativos y
 * lo que ya está en pantalla quedaría oculto hasta el primer scroll.
 */
function enterStart(viewportRatio = 0.88) {
  return (self: ScrollTrigger): number => {
    const el = self.trigger;
    if (!el) return 0;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const natural = top - window.innerHeight * viewportRatio;
    if (top < window.innerHeight) return Math.min(natural, -1);
    return Math.min(natural, ScrollTrigger.maxScroll(window) - 1);
  };
}

const ENTER_START = enterStart();

/**
 * Elementos del selector que pertenecen a este scope y no a un scope anidado.
 * Así, la grilla filtrable de Trabajos (scope propio) no se anima dos veces.
 */
function inScope(scope: HTMLElement, selector: string): HTMLElement[] {
  return Array.from(scope.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.closest('[data-anim-scope]') === scope
  );
}

export function revealLines(scope: HTMLElement): void {
  inScope(scope, '[data-anim="lines"]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      linesClass: 'atlas-line',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 120,
          duration: 1.1,
          ease: EASE_OUT,
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: ENTER_START, once: true },
        });
      },
    });
  });
}

export function fadeUp(scope: HTMLElement): void {
  inScope(scope, '[data-anim="fade"]').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 28,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: ENTER_START, once: true },
    });
  });
}

/**
 * Frases resaltadas: el fondo acento pasa a una capa por palabra que crece con
 * scaleX, en orden de lectura. Sin JS, el resaltado CSS original sigue ahí.
 */
export function sweepHighlights(scope: HTMLElement): void {
  inScope(scope, '[data-anim="highlight"]').forEach((el) => {
    gsap.set(el, { backgroundColor: 'transparent' });
    SplitText.create(el, {
      type: 'words',
      wordsClass: 'atlas-hl-word',
      tag: 'span',
      aria: 'none',
      autoSplit: true,
      onSplit(self) {
        const words = self.words as HTMLElement[];
        const layers = words.map((word, i) => {
          const layer = document.createElement('span');
          layer.className = 'atlas-hl-layer';
          layer.setAttribute('aria-hidden', 'true');
          // Cubre el espacio hasta la palabra siguiente si está en la misma línea.
          const next = words[i + 1];
          const sameLine = next && Math.abs(next.offsetTop - word.offsetTop) < 2;
          const prev = words[i - 1];
          const startsLine = !prev || Math.abs(prev.offsetTop - word.offsetTop) >= 2;
          const gap = sameLine ? next.offsetLeft - (word.offsetLeft + word.offsetWidth) : 4;
          layer.style.left = startsLine ? '-4px' : '0px';
          layer.style.right = `${-Math.max(gap, 0)}px`;
          word.prepend(layer);
          return layer;
        });
        return gsap.from(layers, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.5,
          ease: 'power2.inOut',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: enterStart(0.8), once: true },
        });
      },
    });
  });
}

function formatCounter(value: number, pad: number, suffix: string): string {
  const n = String(Math.round(value));
  return `${pad > 0 ? n.padStart(pad, '0') : n}${suffix}`;
}

export function countUp(scope: HTMLElement): Cleanup[] {
  return inScope(scope, '[data-counter]').map((el) => {
    const target = Number(el.dataset.target ?? '0');
    const pad = Number(el.dataset.pad ?? '0');
    const suffix = el.dataset.suffix ?? '';
    const finalText = formatCounter(target, pad, suffix);
    const state = { value: 0 };

    el.textContent = formatCounter(0, pad, suffix);
    gsap.to(state, {
      value: target,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = formatCounter(state.value, pad, suffix);
      },
      onComplete: () => {
        el.textContent = finalText;
      },
      scrollTrigger: { trigger: el, start: ENTER_START, once: true },
    });

    // Al desmontar (o si se revierte), el número vuelve a su valor final.
    return () => {
      el.textContent = finalText;
    };
  });
}

export function drawRules(scope: HTMLElement): void {
  inScope(scope, '[data-anim="rule-x"]').forEach((el) => {
    gsap.from(el, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1.2,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: el, start: ENTER_START, once: true },
    });
  });
  inScope(scope, '[data-anim="rule-y"]').forEach((el) => {
    gsap.from(el, {
      scaleY: 0,
      transformOrigin: 'center top',
      duration: 1.2,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: el, start: ENTER_START, once: true },
    });
  });
}

export function staggerItems(scope: HTMLElement): void {
  inScope(scope, '[data-anim="stagger"]').forEach((container) => {
    const items = Array.from(container.querySelectorAll<HTMLElement>('[data-anim-item]'));
    if (items.length === 0) return;
    gsap.set(items, { opacity: 0, y: 40 });
    ScrollTrigger.batch(items, {
      start: enterStart(0.92),
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          overwrite: true,
        }),
    });
  });
}

/**
 * Marquesina: avance continuo que se acelera con la velocidad del scroll y
 * vuelve sola a su ritmo base. En dispositivos con hover, se pausa al pasar el mouse.
 */
export function marquee(scope: HTMLElement, touch: boolean): Cleanup[] {
  return inScope(scope, '[data-anim="marquee"]').map((track) => {
    const loop = gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
    let hovered = false;

    ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate(self) {
        if (hovered) return;
        const boost = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 1200);
        gsap.to(loop, {
          timeScale: boost,
          duration: 0.2,
          overwrite: true,
          onComplete: () => {
            gsap.to(loop, { timeScale: 1, duration: 1.2, ease: 'power2.out', overwrite: true });
          },
        });
      },
    });

    if (touch) return () => {};
    const strip = track.parentElement ?? track;
    const onEnter = () => {
      hovered = true;
      gsap.to(loop, { timeScale: 0, duration: 0.4, ease: 'power2.out', overwrite: true });
    };
    const onLeave = () => {
      hovered = false;
      gsap.to(loop, { timeScale: 1, duration: 0.6, ease: 'power2.in', overwrite: true });
    };
    strip.addEventListener('mouseenter', onEnter);
    strip.addEventListener('mouseleave', onLeave);
    return () => {
      strip.removeEventListener('mouseenter', onEnter);
      strip.removeEventListener('mouseleave', onLeave);
    };
  });
}

/**
 * Si el foco del teclado entra en un bloque que todavía no apareció, se
 * completa su animación: nunca se tabula hacia contenido invisible.
 */
export function revealOnFocus(scope: HTMLElement): Cleanup {
  const onFocusIn = (event: FocusEvent) => {
    let node = event.target instanceof HTMLElement ? event.target : null;
    while (node && node !== scope.parentElement) {
      gsap.getTweensOf(node).forEach((tween) => tween.progress(1));
      if (node.hasAttribute('data-anim-item')) gsap.set(node, { opacity: 1, y: 0 });
      node = node.parentElement;
    }
  };
  scope.addEventListener('focusin', onFocusIn);
  return () => scope.removeEventListener('focusin', onFocusIn);
}
