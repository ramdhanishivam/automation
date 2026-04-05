import { test, expect } from '@playwright/test';

test('SauceDemo login and add to cart flow', async ({ page }) => {
  // 1. Go to the site
  await page.goto('https://www.saucedemo.com/');

  // 2. Find 'username' placeholder and fill the user
  await page.getByPlaceholder('Username').fill('standard_user');

  // 3. Find 'password' placeholder and fill the pass
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // 4. Find login button with 'Login' text and click it
  await page.getByRole('button', { name: 'Login' }).click();

  // 5. Check the url is as expected
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // 6. Check if 'Products' text is visible
  await expect(page.getByText('Products')).toBeVisible();

  // 7. Click on 'Add to cart' button of the first product on the page
  //    (the first 'Add to cart' button found)
  await page.locator('button:has-text("Add to cart")').first().click();

  // 8. Click on link with class 'shopping_cart_link' to go to cart
  await page.locator('.shopping_cart_link').click();

  // (Optional) 9. Check if you are on the cart page
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
});