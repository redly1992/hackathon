import { test, expect } from '@playwright/test';

/**
 * Test basic login functionality
 */
test('Common Login Test', async ({ page }) => {
  // Step 1: Navigate to URL
  await page.goto('');

  // Step 2: Click on selector: .login-button
  await page.click('selector: .login-button');

  // Step 3: Fill input[name='username'] with 'testuser'
  await page.fill('Fill input[name='username']', 'testuser');

  // Step 4: Fill input[name='password'] with 'password123'
  await page.fill('Fill input[name='password']', 'password123');

  // Step 5: Click on button[type='submit']
  await page.click('button[type='submit']');

  // Step 6: Assert text contains 'Welcome'
  await expect(page.locator('body')).toContainText('Welcome');
});
