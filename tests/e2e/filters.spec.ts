import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

const pad = (n: number) => String(n).padStart(2, '0');

test('Trabajos: cada filtro cambia la cantidad de casos y el contador, y "Todos" restaura', async ({ page }) => {
  await gotoRoute(page, '/trabajos');
  const cards = page.locator('main article');
  const total = await cards.count();
  expect(total).toBeGreaterThan(3);
  await expect(page.getByText(`MOSTRANDO ${pad(total)} DE ${pad(total)} CASOS`)).toBeVisible();

  const group = page.getByRole('group', { name: 'Filtrar proyectos por disciplina' });
  const labels = ['IDENTIDAD', 'ARCHIVO DIGITAL', 'MOVIMIENTO', 'DIRECCIÓN DE ARTE'];
  const counts: number[] = [];
  for (const label of labels) {
    const button = group.getByRole('button', { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(cards).not.toHaveCount(total);
    const n = await cards.count();
    counts.push(n);
    expect(n).toBeGreaterThan(0);
    await expect(page.getByText(`MOSTRANDO ${pad(n)} DE ${pad(total)} CASOS`)).toBeVisible();
    await expect(page.getByText(`[${pad(n)} PROYECTOS]`)).toBeVisible();
  }
  expect(new Set(counts).size).toBeGreaterThan(1);

  await group.getByRole('button', { name: 'TODOS', exact: true }).click();
  await expect(cards).toHaveCount(total);
  await expect(page.getByText(`MOSTRANDO ${pad(total)} DE ${pad(total)} CASOS`)).toBeVisible();
});

test('Journal: cada categoría cambia la cantidad de ensayos y el contador, y "Todos" restaura', async ({ page }) => {
  await gotoRoute(page, '/journal');
  const items = page.getByRole('link', { name: /^LEER (ENSAYO|ARTÍCULO)/ });
  const total = await items.count();
  expect(total).toBeGreaterThan(3);
  await expect(page.getByText(`${pad(total)} ENSAYOS PUBLICADOS`)).toBeVisible();

  const group = page.getByRole('group', { name: 'Filtrar ensayos por categoría' });
  for (const label of ['TIPOGRAFÍA', 'ARCHIVOS', 'MOVIMIENTO', 'EXHIBICIONES']) {
    const button = group.getByRole('button', { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(items).not.toHaveCount(total);
    const n = await items.count();
    expect(n).toBeGreaterThan(0);
    await expect(page.getByText(`${pad(n)} ENSAYOS PUBLICADOS`)).toBeVisible();
  }

  await group.getByRole('button', { name: 'TODOS', exact: true }).click();
  await expect(items).toHaveCount(total);
  await expect(page.getByText(`${pad(total)} ENSAYOS PUBLICADOS`)).toBeVisible();
});
