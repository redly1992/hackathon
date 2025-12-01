import { test, expect } from '@playwright/test';

test.describe('Simple Demo Test', () => {
  // Test basic navigation and verification.
  test('Homepage Visit', async ({ page }) => {
  // Navigate to the application
  await page.goto('https://playwright.dev');
  await page.waitForLoadState('networkidle');

  // Wait for page to load
  await page.locator('text=page to load').waitFor({ state: 'visible' });

  // Click on Get started" link
  await page.locator('button:has-text("Get started" link"), [role="button"]:has-text("Get started" link")').click();


  // Expected Results:
  // - Page loads successfully
  // - Title is correct
  // - Navigation works
  // - Proper redirect occurs
  });
});
