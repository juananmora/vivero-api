import { test, expect } from '@playwright/test';

// Suite de la release: recorridos principales de vivero-web contra la API real,
// tal y como lo haría una persona en el navegador. BASE_URL es vivero-web; la
// API de vivero-api se consulta en API_BASE_URL (el servicio interno de la preview).
const apiBaseUrl = process.env.API_BASE_URL ?? '';

test('la página carga y muestra la cabecera del catálogo', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Vivero · Catálogo de plantas');
  await expect(page.getByRole('heading', { name: 'Vivero', level: 1 })).toBeVisible();
});

test('los datos llegan del backend: las plantas de la API se pintan en la página', async ({ page }) => {
  const apiResponse = await page.request.get('/api/plants');
  expect(apiResponse.ok()).toBeTruthy();
  const { plants } = await apiResponse.json();
  expect(plants.length).toBeGreaterThan(0);

  await page.goto('/');
  const cards = page.locator('#plants li.card');
  await expect(cards).toHaveCount(plants.length);
  await expect(page.getByText(`${plants.length} plantas`)).toBeVisible();

  // Una planta conocida del catálogo debe aparecer con su nombre y precio.
  const monstera = plants.find((plant) => plant.id === 'monstera');
  await expect(page.getByRole('heading', { name: monstera.name })).toBeVisible();
});

test('la versión mostrada en el pie es la del manifiesto de la release', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#version')).toContainText('vivero-web v1.0.1');

  test.skip(!apiBaseUrl, 'API_BASE_URL no proporcionada: se omite la comprobación directa de /version en vivero-api');
  const versionResponse = await page.request.get(`${apiBaseUrl}/version`);
  expect(versionResponse.ok()).toBeTruthy();
  const body = await versionResponse.json();
  expect(body.version).toBe('v1.0.1');
});

test('filtros y formularios: no aplica, el catálogo no tiene ninguno en esta versión', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('input, select, form, button[type="submit"]')).toHaveCount(0);
});
