import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Menú desktop', () => {
  test('los enlaces del header navegan y marcan la ruta activa', async ({ page }) => {
    await gotoRoute(page, '/');
    const nav = page.getByRole('navigation', { name: 'Navegación Principal' });
    await expect(nav).toBeVisible();
    await expect(page.getByRole('button', { name: 'Abrir menú de navegación completo' })).toBeHidden();

    const targets: [RegExp, string, string][] = [
      [/^trabajos$/i, 'Trabajos — ATLAS', '#/trabajos'],
      [/^estudio$/i, 'Estudio — ATLAS', '#/estudio'],
      [/^servicios$/i, 'Servicios — ATLAS', '#/servicios'],
      [/^journal$/i, 'Journal — ATLAS', '#/journal'],
    ];
    for (const [name, title, hash] of targets) {
      await nav.getByRole('link', { name }).click();
      await expect(page).toHaveTitle(title);
      expect(page.url()).toContain(hash);
      await expect(nav.getByRole('link', { name })).toHaveAttribute('aria-current', 'page');
    }

    await page.getByRole('banner').getByRole('link', { name: 'CONTACTO' }).click();
    await expect(page).toHaveTitle('Contacto — ATLAS');
  });
});

test.describe('Menú mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('abre con foco en Cerrar, Esc cierra y el foco vuelve al botón', async ({ page }) => {
    await gotoRoute(page, '/');
    const opener = page.getByRole('button', { name: 'Abrir menú de navegación completo' });
    const dialog = page.getByRole('dialog', { name: 'Menú principal' });
    await expect(page.getByRole('navigation', { name: 'Navegación Principal' })).toBeHidden();

    await opener.click();
    await expect(dialog).toBeVisible();
    await expect(opener).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: 'Cerrar menú' })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    await expect(opener).toHaveAttribute('aria-expanded', 'false');
  });

  test('el botón Cerrar devuelve el foco y un enlace navega y cierra el menú', async ({ page }) => {
    await gotoRoute(page, '/');
    const opener = page.getByRole('button', { name: 'Abrir menú de navegación completo' });
    const dialog = page.getByRole('dialog', { name: 'Menú principal' });

    await opener.click();
    await page.getByRole('button', { name: 'Cerrar menú' }).click();
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();

    await opener.click();
    await dialog.getByRole('navigation', { name: 'Navegación móvil completa' }).getByRole('link', { name: /servicios/i }).click();
    await expect(page).toHaveTitle('Servicios — ATLAS');
    await expect(dialog).toBeHidden();
  });
});
