import { test, expect } from '@playwright/test';

test.describe('ABC Test - Automation Practice Site', () => {
  test('should navigate to practice site and verify all inputs and text exist', async ({ page }) => {
    // Navigate to the website
    await page.goto('https://practice.automationtesting.in/');
    
    // Verify page title
    await expect(page).toHaveTitle('Automation Practice Site');
    
    // Verify page URL
    await expect(page).toHaveURL('https://practice.automationtesting.in/');
    
    // Verify header logo exists
    await expect(page.getByRole('link', { name: 'Automation Practice Site' }).first()).toBeVisible();
    
    // Verify search input exists
    await expect(page.getByRole('textbox', { name: 'Search' })).toBeVisible();
    
    // Verify main navigation links
    await expect(page.getByRole('link', { name: 'Shop' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'My Account' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Test Cases' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'AT Site' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Demo Site' })).toBeVisible();
    
    // Verify shopping cart link
    await expect(page.getByRole('link', { name: /0 items/ })).toBeVisible();
    
    // Verify "new arrivals" heading
    await expect(page.getByRole('heading', { name: /new arrivals/i })).toBeVisible();
    
    // Verify product items
    await expect(page.getByRole('heading', { name: 'Selenium Ruby', level: 3 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Thinking in HTML', level: 3 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Mastering JavaScript', level: 3 })).toBeVisible();
    
    // Verify "Add to basket" buttons exist for products
    const addToBasketButtons = page.getByRole('link', { name: 'Add to basket' });
    await expect(addToBasketButtons.first()).toBeVisible();
    await expect(await addToBasketButtons.count()).toBeGreaterThanOrEqual(3);
    
    // Verify product prices are displayed
    await expect(page.locator('text=₹500.00').first()).toBeVisible();
    await expect(page.locator('text=₹400.00').first()).toBeVisible();
    await expect(page.locator('text=₹350.00').first()).toBeVisible();
    
    // Verify footer subscribe section
    await expect(page.getByRole('heading', { name: 'Subscribe Here', level: 4 })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Your email address' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Subscribe' })).toBeVisible();
    
    // Verify footer copyright text
    await expect(page.locator('text=©')).toBeVisible();
    await expect(page.locator('text=2025')).toBeVisible();
    
    // Verify social media links exist in footer
    const socialLinks = page.locator('footer a[href*="twitter"], a[href*="facebook"], a[href*="google"], a[href*="youtube"], a[href*="linkedin"]');
    await expect(await socialLinks.count()).toBeGreaterThanOrEqual(5);
    
    // Verify slider images
    await expect(page.getByRole('img', { name: 'Shop Selenium Books' }).first()).toBeVisible();
    await expect(page.getByRole('img', { name: 'HTML' }).first()).toBeVisible();
    await expect(page.getByRole('img', { name: 'JavaScript' }).first()).toBeVisible();
  });
});
