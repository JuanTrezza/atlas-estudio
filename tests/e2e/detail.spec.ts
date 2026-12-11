import { expect, test } from '@playwright/test';
import { ARTICLE_SLUG, gotoRoute, PROJECT_SLUG } from './helpers';

test('Trabajos: una tarjeta abre el detalle, que tiene título, y "proyecto siguiente" avanza', async ({ page }) => {
  await gotoRoute(page, '/trabajos');
  await page.locator('main article').first().getByRole('link', { name: /VER CASO/ }).click();
  await expect(page).toHaveURL(new RegExp(`#/trabajos/${PROJECT_SLUG}$`));
  const h1 = page.locator('main h1').first();
  await expect(h1).toHaveText('KUNSTHALLE WINTERHAFEN');
  await expect(page).toHaveTitle('KUNSTHALLE WINTERHAFEN — ATLAS');

  const next = page.getByRole('link', { name: /PROYECTO SIGUIENTE/ });
  const nextTitle = (await next.innerText()).split('—').pop()!.trim();
  await next.click();
  await expect(page).not.toHaveURL(new RegExp(`#/trabajos/${PROJECT_SLUG}$`));
  await expect(h1).toHaveText(nextTitle);
  await expect(page).toHaveTitle(`${nextTitle} — ATLAS`);
});

test('Journal: un ensayo abre con título y "ensayo siguiente" avanza', async ({ page }) => {
  await gotoRoute(page, '/journal');
  const featured = (await page.locator('main h2').first().innerText()).replace(/\s+/g, ' ').trim();
  await page.getByRole('link', { name: /^LEER ENSAYO/ }).click();
  await expect(page).toHaveURL(new RegExp(`#/journal/${ARTICLE_SLUG}$`));
  const h1 = page.locator('main h1').first();
  await expect(h1).toHaveText(featured);
  const title = (await h1.innerText()).replace(/\s+/g, ' ').trim();
  await expect(page).toHaveTitle(`${title} — ATLAS`);

  const next = page.getByRole('link', { name: /ENSAYO SIGUIENTE/ });
  const nextTitle = (await next.innerText()).replace('ENSAYO SIGUIENTE', '').trim();
  await next.click();
  await expect(page).not.toHaveURL(new RegExp(`#/journal/${ARTICLE_SLUG}$`));
  await expect(h1).toHaveText(nextTitle);
  expect(nextTitle).not.toBe(title);
});
