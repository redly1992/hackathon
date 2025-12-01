import { test, expect } from '@playwright/test';

test.describe('Product Search - Homepage Elements Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.automationtesting.in/');
  });

  test('should verify page title and URL', async ({ page }) => {
    await expect(page).toHaveTitle('Automation Practice Site');
    await expect(page).toHaveURL('https://practice.automationtesting.in/');
  });

  test('should verify header logo and navigation links exist', async ({ page }) => {
    // Verify logo
    const logo = page.getByRole('link', { name: 'Automation Practice Site' });
    await expect(logo).toBeVisible();

    // Verify navigation menu items
    await expect(page.getByRole('link', { name: 'Shop' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'My Account' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Test Cases' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'AT Site' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Demo Site' })).toBeVisible();
  });

  test('should verify search input exists and is functional', async ({ page }) => {
    const searchInput = page.getByRole('textbox', { name: 'Search' });
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toBeEditable();
    
    // Test search functionality
    await searchInput.fill('Selenium');
    await expect(searchInput).toHaveValue('Selenium');
  });

  test('should verify shopping cart link exists', async ({ page }) => {
    const cartLink = page.getByRole('link', { name: /0 items/ });
    await expect(cartLink).toBeVisible();
    await expect(cartLink).toContainText('₹0.00');
  });

  test('should verify slider images exist', async ({ page }) => {
    // Verify slider images
    await expect(page.getByRole('img', { name: 'Shop Selenium Books' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'HTML' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'JavaScript' })).toBeVisible();
  });

  test('should verify "New Arrivals" section heading exists', async ({ page }) => {
    const newArrivalsHeading = page.getByRole('heading', { name: /new arrivals/i });
    await expect(newArrivalsHeading).toBeVisible();
    await expect(newArrivalsHeading).toHaveText('new arrivals');
  });

  test('should verify product listings exist', async ({ page }) => {
    // Verify "Selenium Ruby" product
    await expect(page.getByRole('heading', { name: 'Selenium Ruby' })).toBeVisible();
    await expect(page.getByText('₹500.00').first()).toBeVisible();
    
    // Verify "Thinking in HTML" product with Sale tag
    await expect(page.getByRole('heading', { name: 'Thinking in HTML' })).toBeVisible();
    await expect(page.getByText('Sale!')).toBeVisible();
    await expect(page.getByText('₹450.00')).toBeVisible();
    await expect(page.getByText('₹400.00')).toBeVisible();
    
    // Verify "Mastering JavaScript" product
    await expect(page.getByRole('heading', { name: 'Mastering JavaScript' })).toBeVisible();
    await expect(page.getByText('₹350.00').first()).toBeVisible();
  });

  test('should verify "Add to basket" buttons exist', async ({ page }) => {
    const addToBasketButtons = page.getByRole('link', { name: 'Add to basket' });
    await expect(addToBasketButtons).toHaveCount(3);
    
    // Verify each button is visible
    const buttons = await addToBasketButtons.all();
    for (const button of buttons) {
      await expect(button).toBeVisible();
    }
  });

  test('should verify footer elements exist', async ({ page }) => {
    // Verify footer logo
    const footerLogo = page.getByRole('contentinfo').getByRole('img', { name: 'Site Logo' });
    await expect(footerLogo).toBeVisible();
    
    // Verify "Subscribe Here" section
    await expect(page.getByRole('heading', { name: 'Subscribe Here' })).toBeVisible();
    
    // Verify email subscription input
    const emailInput = page.getByRole('textbox', { name: 'Your email address' });
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toBeEditable();
    
    // Verify subscribe button
    await expect(page.getByRole('button', { name: 'Subscribe' })).toBeVisible();
  });

  test('should verify copyright text exists', async ({ page }) => {
    const copyrightText = page.getByRole('contentinfo').getByText(/© Automation Practice Site 2025/);
    await expect(copyrightText).toBeVisible();
  });

  test('should verify social media links exist', async ({ page }) => {
    // Footer should contain social media links (Twitter, Facebook, Google+, YouTube, LinkedIn)
    const footer = page.getByRole('contentinfo');
    const socialLinks = footer.getByRole('listitem');
    await expect(socialLinks).toHaveCount(5);
  });

  test('should verify email subscription functionality', async ({ page }) => {
    const emailInput = page.getByRole('textbox', { name: 'Your email address' });
    const subscribeButton = page.getByRole('button', { name: 'Subscribe' });
    
    // Test email input
    await emailInput.fill('test@example.com');
    await expect(emailInput).toHaveValue('test@example.com');
    
    // Verify subscribe button is clickable
    await expect(subscribeButton).toBeEnabled();
  });

  test('should verify all navigation links have correct URLs', async ({ page }) => {
    // Shop link
    const shopLink = page.getByRole('link', { name: 'Shop', exact: true });
    await expect(shopLink).toHaveAttribute('href', 'https://practice.automationtesting.in/shop/');
    
    // My Account link
    const myAccountLink = page.getByRole('link', { name: 'My Account' });
    await expect(myAccountLink).toHaveAttribute('href', 'https://practice.automationtesting.in/my-account/');
    
    // Test Cases link
    const testCasesLink = page.getByRole('link', { name: 'Test Cases' });
    await expect(testCasesLink).toHaveAttribute('href', 'https://practice.automationtesting.in/test-cases/');
  });

  test('should verify product images are loaded', async ({ page }) => {
    // Verify product images
    const seleniumRubyImg = page.getByRole('img', { name: 'Selenium Ruby' });
    const thinkingHtmlImg = page.getByRole('img', { name: 'Thinking in HTML' });
    const masteringJsImg = page.getByRole('img', { name: 'Mastering JavaScript' });
    
    await expect(seleniumRubyImg).toBeVisible();
    await expect(thinkingHtmlImg).toBeVisible();
    await expect(masteringJsImg).toBeVisible();
  });
});
