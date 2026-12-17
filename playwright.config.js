import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e/release',
  timeout: 30_000,
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:31948',
    screenshot: 'off',
  },
});
