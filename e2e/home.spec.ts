import { expect, test } from '@playwright/test';

test('home page renders the hero and key sections', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Every Celebration Deserves Exceptional Food');
  await expect(page.getByRole('link', { name: 'Plan Your Event', exact: true })).toBeVisible();
  await expect(page.locator('.hero__plate img')).toHaveAttribute('srcset', /hero-thali-800\.webp 800w/);
  await expect
    .poll(() => page.locator('.hero__plate img').evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
});

test('a known route has a title and a main landmark', async ({ page }) => {
  await page.goto('/menu');

  await expect(page).toHaveTitle(/Menu \| Sankar Catering/);
  await expect(page.locator('main#main')).toBeVisible();
});
