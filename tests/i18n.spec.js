// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Език BG/EN', () => {
  test('по подразбиране е български', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'bg');
    await expect(page.locator('#langSwitch')).toBeVisible();
  });

  test('избор на EN се запазва и превежда login екрана', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('linde_lang', 'en'));
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/[Ѐ-ӿ]{3,}/);
  });

  test('бутонът EN превключва и презарежда', async ({ page }) => {
    await page.goto('/');
    await page.locator('#langSwitch button', { hasText: 'EN' }).click();
    await page.waitForLoadState('load');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(await page.evaluate(() => localStorage.getItem('linde_lang'))).toBe('en');
  });
});
