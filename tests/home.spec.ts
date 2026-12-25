import { test, expect } from '@playwright/test';

test.describe('Ana sayfa', () => {
  test('ana sayfa açılır ve menü görünür', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Automation Exercise');
    await expect(page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
  });

  test('ürünler sayfası açılır', async ({ page }) => {
    await page.goto('/products');

    await expect(page).toHaveURL(/\/products/);
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
  });
});
