import { test, expect } from '@playwright/test';

test.describe('Login Feature Test Scenarios', () => {
  test('User Login - Invalid Credentials', async ({ page }) => {
  await page.goto('"https://example.com/login"');
  await page.fill('input[type="email"], input[name="email"], [data-testid*="email"]', 'invalid@example.com');
  await page.fill('input[type="password"], input[name="password"], [data-testid*="password"]', 'wrongpassword');
  await page.click('button:has-text(""Login""), [role="button"]:has-text(""Login"")');
  await expect(page.locator('text=error message')).toBeVisible();
  await expect(page.locator('body')).toContainText('invalid credentials');

  // Expected Results:
  // - Login fails
  // - Error message is displayed
  // - User remains on login page
  });
});
