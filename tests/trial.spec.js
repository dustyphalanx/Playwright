const { test,expect } =require('@playwright/test')

test('Matrix', async ({ page }) => {
  await page.goto('https://www.jbhifi.co.nz/')
  await page.getByRole('textbox', { name: 'Search products, brands, and' }).click()
  await page.locator('input[type="text"]').fill('matrix')
  await page.locator('input[type="text"]').press('Enter')
  await page.getByRole('button', { name: 'Start Search' }).click()
  await page.getByRole('link', { name: 'Matrix, The : Resurrections Matrix, The : Resurrections 4K Ultra HD/Blu-Ray 2.3' }).click()
  await page.getByTestId('add-to-cart-button').click()
})
