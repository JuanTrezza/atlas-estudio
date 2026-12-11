import { expect, test } from '@playwright/test';
import { collectProblems, gotoRoute, ROUTES, scrollThrough } from './helpers';

test.describe('Rutas', () => {
  for (const route of ROUTES) {
    test(`${route.name} carga con su título y sin errores de consola`, async ({ page }) => {
      const problems = collectProblems(page);
      await gotoRoute(page, route.hash);
      await expect(page).toHaveTitle(route.title);
      await expect(page.locator('main h1').first()).not.toBeEmpty();
      await scrollThrough(page);
      expect(problems).toEqual([]);
    });
  }

  test('una ruta inexistente muestra la página 404 con salida al inicio', async ({ page }) => {
    await gotoRoute(page, '/esto/no/existe');
    await expect(page).toHaveTitle('Página no encontrada — ATLAS');
    await expect(page.locator('main h1')).toContainText(/no\s*encontrada/i);
    await page.getByRole('main').getByRole('link').first().click();
    await expect(page).toHaveTitle('ATLAS — Estudio Creativo Independiente');
  });

  test('un proyecto o artículo inexistente no rompe la página', async ({ page }) => {
    const problems = collectProblems(page);
    await gotoRoute(page, '/trabajos/no-existe');
    await expect(page).toHaveTitle('Proyecto no encontrado — ATLAS');
    await gotoRoute(page, '/journal/no-existe');
    await expect(page).toHaveTitle('Artículo no encontrado — ATLAS');
    expect(problems).toEqual([]);
  });
});
