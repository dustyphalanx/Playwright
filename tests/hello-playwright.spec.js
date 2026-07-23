const { test } = require('@playwright/test');

test('add Matrix collection to cart', async ({ page }) => {
  await page.goto('https://www.jbhifi.co.nz/');
  await page.getByRole('textbox', { name: 'Search products, brands, and' }).click();
  await page.locator('input[type="text"]').fill('matrix');
  await page.getByRole('link', { name: 'Matrix, The - 4 Film Collection Matrix, The - 4 Film Collection 4 4K Ultra HD 5' }).click();
  await page.getByTestId('add-to-cart-button').click();
  await page.getByTestId('slideout-checkout-button').click();
  await page.screenshot({ path: 'matrix.png' });
});