import { test, expect } from '@playwright/test';

test('SauceDemo full checkout flow', async ({ page }) => {
  // Go to the site
  await page.goto('https://www.saucedemo.com/');

  // Fill username
  await page.getByPlaceholder('Username').fill('standard_user');

  // Fill password
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Check successful login URL
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Check 'Products' text is visible
  await expect(page.getByText('Products')).toBeVisible();

  await page.waitForTimeout(5000);

  // Click 'Add to cart' on first product
  await page.locator('button:has-text("Add to cart")').first().click();

  // Click on cart icon
  await page.locator('.shopping_cart_link').click();

  await page.waitForTimeout(5000);


  // Click on checkout button
  await page.locator('#checkout').click();

  // Check we are on the checkout step one page
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

  // Fill in checkout information
  await page.locator('[data-test="firstName"]').fill('Shivam');
  await page.locator('[data-test="lastName"]').fill('Sangani');
  await page.locator('[data-test="postalCode"]').fill('444001');

  // Wait for 10 seconds
  await page.waitForTimeout(5000);

  // Click continue
  await page.locator('#continue').click();

  // Check we are on checkout step two page
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

  // Find cart_quantity and verify value is '1'
  const cartQuantity = await page.locator('.cart_quantity').textContent();
  expect(cartQuantity?.trim()).toBe('1');

  // Click finish
  await page.locator('#finish').click();

  // Check URL is checkout complete
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');

  // Check 'Thank you for your order!' exists on page
  await expect(page.getByText('Thank you for your order!')).toBeVisible();

  await page.waitForTimeout(5000);

});