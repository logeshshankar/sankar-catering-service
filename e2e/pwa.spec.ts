import { expect, test } from '@playwright/test';

test('the manifest is valid and every icon is reachable', async ({ page, request }) => {
  await page.goto('/');

  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', 'manifest.webmanifest');
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', 'icons/apple-touch-icon.png');

  const response = await request.get('/manifest.webmanifest');
  expect(response.ok()).toBeTruthy();

  const manifest = (await response.json()) as {
    name: string;
    short_name: string;
    start_url: string;
    display: string;
    icons: { src: string; sizes: string; purpose: string }[];
  };

  expect(manifest.name).toBe('Sankar Catering');
  expect(manifest.short_name).toBe('Sankar');
  expect(manifest.start_url).toBe('/');
  expect(manifest.display).toBe('standalone');
  expect(manifest.icons.some((icon) => icon.sizes === '512x512' && icon.purpose === 'maskable')).toBe(true);

  for (const icon of manifest.icons) {
    const iconResponse = await request.get(`/${icon.src}`);
    expect(iconResponse.ok(), `${icon.src} should be served`).toBeTruthy();
  }
});

test('an installable app shows the install banner and hides it after installing', async ({ page }) => {
  await page.goto('/');
  // The layout must exist before dispatching, because the service registers its listener there.
  await page.locator('app-install-prompt').waitFor({ state: 'attached' });

  await page.evaluate(() => {
    const event = new Event('beforeinstallprompt', { cancelable: true });
    Object.defineProperty(event, 'prompt', { value: () => Promise.resolve() });
    Object.defineProperty(event, 'userChoice', {
      value: Promise.resolve({ outcome: 'accepted', platform: 'web' }),
    });
    window.dispatchEvent(event);
  });

  await expect(page.getByRole('button', { name: 'Install', exact: true })).toBeVisible({ timeout: 8_000 });
  await page.getByRole('button', { name: 'Install', exact: true }).click();

  await expect(page.getByRole('button', { name: 'Install', exact: true })).toBeHidden();
});

test('dismissing the install banner is remembered', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('sankar-pwa-install-dismissed', String(Date.now())));
  await page.reload();
  await page.locator('app-install-prompt').waitFor({ state: 'attached' });

  await page.evaluate(() => {
    const event = new Event('beforeinstallprompt', { cancelable: true });
    Object.defineProperty(event, 'prompt', { value: () => Promise.resolve() });
    Object.defineProperty(event, 'userChoice', { value: Promise.resolve({ outcome: 'dismissed', platform: 'web' }) });
    window.dispatchEvent(event);
  });

  await page.waitForTimeout(5_600);
  await expect(page.getByRole('button', { name: 'Install', exact: true })).toBeHidden();
});
