import { expect, test } from '@playwright/test';
import { gotoRoute, ROUTES, scrollThrough } from './helpers';

const WIDTHS = [320, 360, 390, 414];

/** Elementos cuyo borde derecho supera el ancho de la ventana (salvo recorte legítimo). */
function findOverflow(): string[] {
  const vw = window.innerWidth;
  const out: string[] = [];
  const clipped = (el: Element) => {
    for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
      const o = getComputedStyle(a).overflowX;
      if ((o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll') && a.getBoundingClientRect().right <= vw + 0.5) {
        return true;
      }
    }
    return false;
  };
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (el.closest('.sr-only')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    if (r.right > vw + 0.5 && !clipped(el)) {
      out.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 50)} right=${r.right.toFixed(1)} (vw=${vw})`);
    }
  }
  return out;
}

test.describe('Sin desborde horizontal', () => {
  for (const width of WIDTHS) {
    test(`${width}px: ninguna ruta se sale por la derecha`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ROUTES) {
        await gotoRoute(page, route.hash);
        await scrollThrough(page);
        expect(await page.evaluate(findOverflow), `${route.name} a ${width}px`).toEqual([]);
      }
    });
  }

  test('390px: el formulario de contacto tampoco desborda con errores ni enviado', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await gotoRoute(page, '/contacto');
    const form = page.locator('#atlas-contact-form');
    await form.getByRole('button', { name: 'ENVIAR CONSULTA' }).click();
    await expect(form.locator('span[id^="error-"]')).toHaveCount(3);
    expect(await page.evaluate(findOverflow), 'con errores').toEqual([]);

    await form.locator('#contact-institution').fill('Fundación Casa del Astillero');
    await form.locator('#contact-email').fill('curaduria@institucion.example');
    await form.locator('#contact-summary').fill('Identidad de exhibición y archivo digital para 2026.');
    await form.getByRole('button', { name: 'ENVIAR CONSULTA' }).click();
    await expect(form.getByRole('status')).toContainText('CONSULTA REGISTRADA');
    expect(await page.evaluate(findOverflow), 'enviado').toEqual([]);
  });
});
