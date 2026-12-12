import { expect, test } from '@playwright/test';

test.describe('menu', () => {
  test('every dish card shows a photograph', async ({ page }) => {
    await page.goto('/menu');

    const cards = page.locator('app-dish-card');
    await expect(page.getByText('Showing 33 dishes')).toBeVisible();
    await expect(cards).toHaveCount(33);

    const images = page.locator('app-dish-card img');
    await expect(images).toHaveCount(33);

    // Every photo is a local WebP with an 800w companion for the srcset.
    const sources = await images.evaluateAll((nodes) =>
      nodes.map((node) => ({
        src: node.getAttribute('src') ?? '',
        srcset: node.getAttribute('srcset') ?? '',
      })),
    );
    for (const { src, srcset } of sources) {
      expect(src).toMatch(/^images\/[a-z0-9-]+\.webp$/);
      expect(srcset).toContain(`${src.replace(/\.webp$/, '-800.webp')} 800w`);
    }

    // Scroll the grid so lazy images are fetched, then make sure none are broken.
    await cards.last().scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        images.evaluateAll((nodes) => nodes.filter((node) => (node as HTMLImageElement).naturalWidth === 0).length),
      )
      .toBe(0);

    // Illustrated fallbacks must not be used any more.
    await expect(page.locator('app-dish-card app-food-art svg')).toHaveCount(0);
  });

  test('shows photo credits for licensed images', async ({ page }) => {
    await page.goto('/menu');

    const credits = page.locator('details.credits');
    await credits.locator('summary').click();
    await expect(credits).toHaveAttribute('open', '');
    await expect(credits.getByRole('link', { name: 'source' }).first()).toHaveAttribute(
      'href',
      /commons\.wikimedia\.org/,
    );
  });
});
