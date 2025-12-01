import { test, expect } from '@playwright/test';

test.describe('Simple Demo Test', () => {
  test('Homepage Visit', async ({ page }) => {
  await page.goto('"https://playwright.dev"');
  await page.waitForSelector('text=page to load', { state: 'visible' });
  await expect(page.locator('body')).toContainText('playwright');
  await page.click('button:has-text("Get started" link"), [role="button"]:has-text("Get started" link")');
  await expect(page).toHaveURL(new RegExp('\/docs\/intro'));

  // Expected Results:
  // - Page loads successfully
  // - Title is correct
  // - Navigation works
  // - Proper redirect occurs
  });
});
