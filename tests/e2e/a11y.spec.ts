import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { gotoRoute, ROUTES, scrollThrough } from './helpers';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

async function seriousViolations(page: import('@playwright/test').Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  return results.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.slice(0, 5).map((n) => `${n.target.join(' ')} :: ${n.failureSummary?.split('\n').slice(0, 3).join(' | ')}`),
    }));
}

test.describe('Accesibilidad (axe): 0 violaciones serias o críticas', () => {
  for (const vp of VIEWPORTS) {
    for (const route of ROUTES) {
      test(`${route.name} · ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await gotoRoute(page, route.hash);
        await scrollThrough(page);
        await page.evaluate(() => window.scrollTo(0, 0));
        // Espera (por condición) a que terminen las animaciones de entrada: con opacidad a medias el contraste se mide mal.
        await page.waitForFunction(() =>
          [...document.querySelectorAll('main *, header *, footer *')].every((el) => {
            let o = 1;
            for (let a: Element | null = el; a; a = a.parentElement) o *= Number(getComputedStyle(a).opacity);
            return o > 0.99 || o === 0;
          })
        );
        expect(await seriousViolations(page)).toEqual([]);
      });
    }
  }

  test('menú mobile abierto', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await gotoRoute(page, '/');
    await page.getByRole('button', { name: 'Abrir menú de navegación completo' }).click();
    await expect(page.getByRole('dialog', { name: 'Menú principal' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cerrar menú' })).toBeFocused();
    // Deja pasar la animación de apertura del panel.
    await expect.poll(() => page.evaluate(() => document.querySelector('[data-menu-item]')?.getBoundingClientRect().top ?? -1)).toBeGreaterThan(0);
    await page.waitForFunction(() => {
      const el = document.querySelector('[data-menu-meta]');
      return !!el && getComputedStyle(el).opacity === '1';
    });
    expect(await seriousViolations(page)).toEqual([]);
  });
});
