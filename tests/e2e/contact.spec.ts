import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Formulario de contacto', () => {
  test('valida, registra la consulta y no hace ninguna request de red', async ({ page }) => {
    await gotoRoute(page, '/contacto');
    const form = page.locator('#atlas-contact-form');
    await expect(form).toBeVisible();
    await expect(page.getByRole('button', { name: 'ENVIAR CONSULTA' })).toBeVisible();

    // La app precarga en segundo plano los chunks de las demás rutas: se espera a que la red
    // quede quieta. De acá en adelante no debe salir ninguna request.
    await page.waitForLoadState('networkidle');
    const requests: string[] = [];
    page.on('request', (r) => requests.push(`${r.method()} ${r.url()}`));

    const send = form.getByRole('button', { name: 'ENVIAR CONSULTA' });
    const alerts = form.locator('span[id^="error-"]');

    // 1) Vacío: los 3 campos con error.
    await send.click();
    await expect(alerts).toHaveCount(3);
    for (const id of ['contact-institution', 'contact-email', 'contact-summary']) {
      await expect(form.locator(`#${id}`)).toHaveAttribute('aria-invalid', 'true');
    }
    await expect(form.getByRole('alert')).toContainText('ERROR EN EL FORMULARIO');

    // 2) Mail inválido: solo el mail queda marcado.
    await form.locator('#contact-institution').fill('Fundación Casa del Astillero');
    await form.locator('#contact-email').fill('esto-no-es-un-mail');
    await form.locator('#contact-summary').fill('Identidad de exhibición y archivo digital para 2026.');
    await send.click();
    await expect(alerts).toHaveCount(1);
    await expect(form.locator('#contact-email')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('#contact-institution')).toHaveAttribute('aria-invalid', 'false');
    await expect(form.locator('#contact-summary')).toHaveAttribute('aria-invalid', 'false');

    // 3) Datos válidos: consulta registrada con código.
    await form.locator('#contact-email').fill('curaduria@institucion.example');
    await send.click();
    const status = form.getByRole('status');
    await expect(status).toContainText('CONSULTA REGISTRADA');
    await expect(status).toContainText(/\[ATL-\d{4}-\d{4}\]/);
    await expect(alerts).toHaveCount(0);
    await expect(form.locator('#contact-email')).toHaveValue('');

    expect(requests).toEqual([]);
  });

  test('los datos de contacto de la página usan dominios reservados (.example)', async ({ page }) => {
    await gotoRoute(page, '/contacto');
    const html = await page.content();
    const mails = html.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) ?? [];
    expect(mails.length).toBeGreaterThan(0);
    for (const mail of mails) expect(mail).toMatch(/\.example$/i);
  });
});
