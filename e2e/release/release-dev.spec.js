import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BASE_URL = process.env.BASE_URL;
const API_URL = process.env.API_URL;
if (!BASE_URL) throw new Error('BASE_URL es obligatorio');
if (!API_URL) throw new Error('API_URL es obligatorio (versión del API)');

const EXPECTED_WEB = 'v1.1.0';
const EXPECTED_API = 'v1.0.1';
const SHOTS = join(process.cwd(), process.env.E2E_REPORT_DIR ?? 'reports/release-pre', 'e2e');
mkdirSync(SHOTS, { recursive: true });
const shot = (page, name) => page.screenshot({ path: join(SHOTS, name), fullPage: true });

const collect = (page) => {
  const problems = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(`consola: ${msg.text()}`);
  });
  page.on('pageerror', (err) => problems.push(`excepción: ${err.message}`));
  page.on('response', (res) => {
    if (res.status() >= 400) problems.push(`HTTP ${res.status()}: ${res.url()}`);
  });
  return problems;
};

test('AC-01 · la página carga con su cabecera y título', async ({ page }) => {
  const response = await page.goto(BASE_URL);
  expect(response.status()).toBe(200);
  await expect(page).toHaveTitle('Vivero · Catálogo de plantas');
  await expect(page.locator('header h1')).toHaveText('Vivero');
  await shot(page, 'ac-01.png');
});

test('AC-02 · el catálogo se carga desde el backend', async ({ page, request }) => {
  const api = await request.get(`${BASE_URL}/api/plants`);
  expect(api.status()).toBe(200);
  const { plants } = await api.json();
  expect(plants.length).toBeGreaterThan(0);

  await page.goto(BASE_URL);
  await expect(page.locator('#status')).toHaveText(`${plants.length} plantas`);
  const cards = page.locator('#plants li.card');
  await expect(cards).toHaveCount(plants.length);
  for (const plant of plants) {
    await expect(cards.filter({ has: page.getByRole('heading', { name: plant.name, exact: true }) })).toHaveCount(1);
  }
  await shot(page, 'ac-02.png');
});

test('AC-03 · la versión mostrada es la del manifiesto', async ({ page, request }) => {
  const version = await request.get(`${API_URL}/version`);
  expect(version.status()).toBe(200);
  const apiInfo = await version.json();
  expect(apiInfo).toMatchObject({ version: EXPECTED_API });

  await page.goto(BASE_URL);
  await expect(page.locator('#status')).toHaveText(/plantas$/);
  await expect(page.locator('#version')).toHaveText(`vivero-web ${EXPECTED_WEB} · ${apiInfo.environment}`);
  await shot(page, 'ac-03.png');
});

test('AC-04 · precios en euros y etiquetas de luz y riego', async ({ page }) => {
  await page.goto(BASE_URL);
  const monstera = page.locator('#plants li.card', { hasText: 'Monstera' });
  await expect(monstera.locator('.price')).toHaveText('18,50 €');
  await expect(monstera.locator('p').first()).toContainText('Semisombra');
  await expect(monstera.locator('p').first()).toContainText('Riego medio');
  const prices = await page.locator('#plants .price').allTextContents();
  expect(prices.length).toBeGreaterThan(0);
  for (const price of prices) expect(price).toMatch(/^\d+,\d{2} €$/);
  await shot(page, 'ac-04.png');
});

test('AC-05 · fallo controlado si el backend no responde', async ({ page }) => {
  await page.route('**/api/plants', (route) => route.abort());
  await page.goto(BASE_URL);
  await expect(page.locator('#status')).toHaveText(
    'No se ha podido cargar el catálogo. Vuelve a intentarlo en unos minutos.',
  );
  await expect(page.locator('#plants li.card')).toHaveCount(0);
  await shot(page, 'ac-05.png');
});

test('AC-06 · sin errores de consola, excepciones ni respuestas 4xx/5xx', async ({ page }) => {
  const problems = collect(page);
  await page.goto(BASE_URL);
  await expect(page.locator('#status')).toHaveText(/plantas$/);
  await page.waitForLoadState('networkidle');
  await shot(page, 'ac-06.png');
  expect(problems).toEqual([]);
});
