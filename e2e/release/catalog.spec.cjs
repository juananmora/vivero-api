const { test, expect } = require('@playwright/test');

const requiredEnv = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
};

test('loads the catalogue data and displays the released component versions', async ({ page }) => {
  const baseURL = requiredEnv('BASE_URL');
  const expectedApiVersion = requiredEnv('EXPECTED_API_VERSION');
  const expectedWebVersion = requiredEnv('EXPECTED_WEB_VERSION');
  const expectedEnvironment = requiredEnv('EXPECTED_ENVIRONMENT');
  const apiPort = requiredEnv('API_PORT');

  const catalogueResponse = page.waitForResponse((response) =>
    new URL(response.url()).pathname === '/api/plants' && response.request().method() === 'GET'
  );
  await page.goto(baseURL);
  await expect(page.getByRole('heading', { name: 'Vivero', level: 1 })).toBeVisible();

  const response = await catalogueResponse;
  expect(response.ok()).toBe(true);
  const { plants } = await response.json();
  expect(plants.length).toBeGreaterThan(0);
  await expect(page.getByRole('status')).toHaveText(`${plants.length} plantas`);

  const plantHeadings = page.getByRole('main').getByRole('heading', { level: 2 });
  await expect(plantHeadings).toHaveCount(plants.length);
  for (const plant of plants) {
    await expect(page.getByRole('heading', { name: plant.name, level: 2 })).toBeVisible();
  }

  await expect(page.locator('#version')).toHaveText(
    `vivero-web ${expectedWebVersion} · ${expectedEnvironment}`
  );

  const apiVersionUrl = new URL('/version', baseURL);
  apiVersionUrl.port = apiPort;
  const apiVersionResponse = await page.request.get(apiVersionUrl.toString());
  expect(apiVersionResponse.ok()).toBe(true);
  const apiVersion = await apiVersionResponse.json();
  expect(apiVersion).toMatchObject({ version: expectedApiVersion, environment: expectedEnvironment });
});
