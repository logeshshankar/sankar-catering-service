import { expect, test } from '@playwright/test';

async function fillRequiredFields(page: import('@playwright/test').Page) {
  await page.getByLabel('Your name').fill('Test User');
  await page.getByLabel('Event type').selectOption('Wedding');
  await page.getByLabel('Number of guests').fill('100');
}

test('invalid submit focuses the first field and shows linked errors', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send enquiry' }).click();

  await expect(page.locator('#e-name')).toBeFocused();
  await expect(page.locator('#e-name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#e-name')).toHaveAttribute('aria-describedby', 'e-name-error');
  await expect(page.locator('#e-name-error')).toHaveAttribute('role', 'alert');
});

test('phone validation rejects dashes and accepts digits', async ({ page }) => {
  await page.goto('/contact');
  await fillRequiredFields(page);
  await page.getByLabel('Phone number').fill('--------');
  await page.getByRole('button', { name: 'Send enquiry' }).click();

  await expect(page.locator('#e-phone')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#e-phone-error')).toContainText('8–15 digits');

  await page.getByLabel('Phone number').fill('+919876543210');
  await expect(page.locator('#e-phone')).toHaveAttribute('aria-invalid', 'false');
  await expect(page.locator('#e-phone-error')).toHaveCount(0);
});

test('direct submit shows a success message', async ({ page }) => {
  await page.route('**/api/enquiry', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) }),
  );

  await page.goto('/contact');
  await fillRequiredFields(page);
  await page.getByLabel('Phone number').fill('+919876543210');
  await page.getByRole('button', { name: 'Send enquiry' }).click();

  await expect(page.getByRole('status')).toContainText('Thank you');
});

test('copy details gives feedback', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/contact');
  await page.getByLabel('Your name').fill('Test User');
  await page.getByLabel('Phone number').fill('9876543210');
  await page.getByRole('button', { name: 'Copy details' }).click();

  await expect(page.getByRole('status')).toContainText('copied');
});
