import { expect, test } from '@playwright/test';

test.describe('mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('opens, closes on Escape and returns focus to the burger', async ({ page }) => {
    await page.goto('/');
    const burger = page.getByRole('button', { name: 'Toggle menu' });
    const nav = page.locator('#site-nav');

    await expect(nav).toBeHidden();
    await burger.click();
    await expect(nav).toBeVisible();
    await expect(burger).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
    await expect(burger).toHaveAttribute('aria-expanded', 'false');
    await expect(burger).toBeFocused();
  });

  test('closes when tapping outside the header', async ({ page }) => {
    await page.goto('/');
    const burger = page.getByRole('button', { name: 'Toggle menu' });
    const nav = page.locator('#site-nav');

    await burger.click();
    await expect(nav).toBeVisible();

    // Click well below the open menu panel so the click target is not covered by it.
    await page.mouse.click(20, 780);
    await expect(nav).toBeHidden();
  });
});
