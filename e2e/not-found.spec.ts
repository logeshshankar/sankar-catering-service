import { expect, test } from '@playwright/test';

test('unknown routes show the not-found page', async ({ page }) => {
  await page.goto('/this-page-does-not-exist');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Page not found');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('#main').getByRole('link', { name: 'Menu' })).toBeVisible();
});
