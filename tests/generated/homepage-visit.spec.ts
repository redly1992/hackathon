import { test, expect } from '@playwright/test';

test.describe('Simple Demo Test', () => {
  test('Homepage Visit', async ({ page }) => {
  await page.goto('https://www.google.com');
  // TODO: Implement custom for Find search element
  await page.fill('text=that element', 'a Red ga lam');

  // Expected Results:
  // - Assert that the text is shows successfully
  });
});
