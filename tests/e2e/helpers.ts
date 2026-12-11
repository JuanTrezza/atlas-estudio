import { expect, type Page } from '@playwright/test';

export const PROJECT_SLUG = 'kunsthalle-winterhafen';
export const ARTICLE_SLUG = 'reticulas-suizas-archivos-digitales';

export interface RouteCase {
  name: string;
  hash: string;
  title: string;
}

/** Las 9 rutas del sitio con el título de pestaña que corresponde a cada una. */
export const ROUTES: RouteCase[] = [
  { name: 'Inicio', hash: '/', title: 'ATLAS — Estudio Creativo Independiente' },
  { name: 'Trabajos', hash: '/trabajos', title: 'Trabajos — ATLAS' },
  { name: 'Detalle de proyecto', hash: `/trabajos/${PROJECT_SLUG}`, title: 'KUNSTHALLE WINTERHAFEN — ATLAS' },
  { name: 'Estudio', hash: '/estudio', title: 'Estudio — ATLAS' },
  { name: 'Servicios', hash: '/servicios', title: 'Servicios — ATLAS' },
  { name: 'Journal', hash: '/journal', title: 'Journal — ATLAS' },
  {
    name: 'Detalle de artículo',
    hash: `/journal/${ARTICLE_SLUG}`,
    title: 'RETÍCULAS SUIZAS PARA ARCHIVOS CULTURALES DE LARGA DURACIÓN — ATLAS',
  },
  { name: 'Contacto', hash: '/contacto', title: 'Contacto — ATLAS' },
  { name: '404', hash: '/ruta-que-no-existe', title: 'Página no encontrada — ATLAS' },
];

/** Abre una ruta (HashRouter) y espera a que su h1 esté en pantalla. */
export async function gotoRoute(page: Page, hash: string, query = ''): Promise<void> {
  await page.goto(`./${query}#${hash}`);
  await expect(page.locator('main h1').first()).toBeVisible();
}

/** Recorre la página de punta a punta para disparar todo lo que depende del scroll. */
export async function scrollThrough(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.7));
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    for (let y = 0; y < max(); y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(() => r(null)));
    }
    window.scrollTo(0, max());
    await new Promise((r) => requestAnimationFrame(() => r(null)));
  });
}

/** Errores de consola, excepciones y respuestas HTTP fallidas de la página. */
export function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') problems.push(`${m.type()}: ${m.text()}`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400) problems.push(`HTTP ${r.status()} ${r.url()}`);
  });
  page.on('requestfailed', (r) => problems.push(`requestfailed: ${r.url()}`));
  return problems;
}
