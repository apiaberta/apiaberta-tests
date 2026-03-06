import { test, expect } from '@playwright/test';

test.describe('API Aberta — UI tests', () => {

  test('a. Landing page carrega com título correcto', async ({ page }) => {
    await page.goto('https://apiaberta.pt');
    await expect(page).toHaveTitle(/api aberta|apiaberta/i);
  });

  test('b. Dev portal carrega', async ({ page }) => {
    await page.goto('https://app.apiaberta.pt');
    // Just check it loads (2xx or redirect to login is fine)
    expect(page.url()).toMatch(/app\.apiaberta\.pt/);
  });

  test('c. Status page carrega e mostra ok', async ({ page }) => {
    await page.goto('https://status.apiaberta.pt');
    const body = await page.textContent('body');
    expect(body.toLowerCase()).toMatch(/ok|operational|up/);
  });

});
