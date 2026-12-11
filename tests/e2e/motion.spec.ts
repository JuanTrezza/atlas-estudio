import { expect, test } from '@playwright/test';
import { gotoRoute, ROUTES } from './helpers';

declare global {
  interface Window {
    __atlasMotion?: { count: () => number };
  }
}

test.describe('prefers-reduced-motion', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const route of ROUTES) {
    test(`${route.name}: el contenido aparece completo sin scrollear y sin Lenis`, async ({ page }) => {
      await gotoRoute(page, route.hash);
      // Sin Lenis: no hay clase "lenis" en <html>.
      await expect(page.locator('html.lenis')).toHaveCount(0);

      // Todo texto de la página es opaco y no está desplazado, aunque esté fuera de pantalla.
      const hidden = await page.evaluate(() => {
        const bad: string[] = [];
        for (const el of document.querySelectorAll('main *, header *, footer *')) {
          if (el.closest('[aria-hidden="true"], .sr-only, svg')) continue;
          const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && (n.textContent ?? '').trim());
          if (!hasText) continue;
          let opacity = 1;
          for (let a: Element | null = el; a; a = a.parentElement) opacity *= Number(getComputedStyle(a).opacity);
          if (opacity < 0.99) bad.push(`opacity ${opacity.toFixed(2)}: ${(el.textContent ?? '').trim().slice(0, 40)}`);
        }
        const moved = [...document.querySelectorAll('.atlas-line, [data-anim-item], [data-anim]')].filter((el) => {
          const t = getComputedStyle(el).transform;
          return t !== 'none' && t !== 'matrix(1, 0, 0, 1, 0, 0)';
        });
        return { bad, moved: moved.length };
      });
      expect(hidden.bad).toEqual([]);
      expect(hidden.moved).toBe(0);
    });
  }

  test('no se crea ningún ScrollTrigger', async ({ page }) => {
    await page.goto('./?debug-motion#/');
    await expect(page.locator('main h1').first()).toBeVisible();
    const count = await page.evaluate(() => window.__atlasMotion?.count() ?? 0);
    expect(count).toBe(0);
  });
});

test.describe('Movimiento normal', () => {
  test('Lenis está activo y la home crea ScrollTriggers', async ({ page }) => {
    await page.goto('./?debug-motion#/');
    await expect(page.locator('html.lenis')).toHaveCount(1);
    await expect.poll(() => page.evaluate(() => window.__atlasMotion?.count() ?? 0)).toBeGreaterThan(0);
  });

  test('los ScrollTriggers no se acumulan al navegar varias veces', async ({ page }) => {
    await page.goto('./?debug-motion#/');
    const count = () => page.evaluate(() => window.__atlasMotion?.count() ?? -1);
    const nav = page.getByRole('navigation', { name: 'Navegación Principal' });
    const visit = async (name: RegExp, title: string) => {
      await nav.getByRole('link', { name }).click();
      await expect(page).toHaveTitle(title);
    };

    // Línea base de cada ruta en la primera visita, ya estabilizada.
    const stable = async (previous: number | null) => {
      let last = -2;
      await expect.poll(async () => {
        const c = await count();
        const ok = c === last && c >= 0;
        last = c;
        return ok;
      }).toBe(true);
      return previous === null ? last : previous;
    };

    const base: Record<string, number> = {};
    base.trabajos = (await visit(/^trabajos$/i, 'Trabajos — ATLAS'), await stable(null));
    base.estudio = (await visit(/^estudio$/i, 'Estudio — ATLAS'), await stable(null));
    base.journal = (await visit(/^journal$/i, 'Journal — ATLAS'), await stable(null));
    expect(Object.values(base).every((n) => n > 0)).toBe(true);

    for (let i = 0; i < 3; i++) {
      await visit(/^trabajos$/i, 'Trabajos — ATLAS');
      await expect.poll(count).toBe(base.trabajos);
      await visit(/^estudio$/i, 'Estudio — ATLAS');
      await expect.poll(count).toBe(base.estudio);
      await visit(/^journal$/i, 'Journal — ATLAS');
      await expect.poll(count).toBe(base.journal);
    }

    // Filtrar tampoco acumula.
    const group = page.getByRole('group', { name: 'Filtrar ensayos por categoría' });
    for (const label of ['ARCHIVOS', 'TODOS', 'MOVIMIENTO', 'TODOS']) {
      await group.getByRole('button', { name: label, exact: true }).click();
    }
    await expect.poll(count).toBe(base.journal);
  });
});
