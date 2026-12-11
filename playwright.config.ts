import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
// PW_CHANNEL=chrome permite usar el Chrome instalado en vez del Chromium de Playwright.
const channel = process.env.PW_CHANNEL || undefined;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    // La barra final es necesaria: las rutas relativas ('./#/trabajos') cuelgan de /atlas-estudio/.
    baseURL: `http://localhost:${PORT}/atlas-estudio/`,
    channel,
    trace: 'retain-on-failure',
    locale: 'es-AR',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], channel, viewport: { width: 1440, height: 900 } } }],
  webServer: {
    command: `npm run preview -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/atlas-estudio/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
