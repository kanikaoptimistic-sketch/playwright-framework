import {test,expect} from '@playwright/test';

test.beforeEach('valid user can log in', async ({ page }) => {
    await page.goto('/');                                  // uses baseURL from config
    await page.getByTestId('username').fill(process.env.APP_USER!);
    await page.getByTestId('password').fill(process.env.APP_PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
});

test('adding a product to cart',async({page})=>{
await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
const cart = page.locator("//a[contains(@aria-label, 'Cart')]");
await expect(cart).toHaveAttribute('aria-label', 'Cart, 1 items');
});


test('filter finds the right product card', async ({ page }) => {
    // 1. Find the one card that contains "Sauce Labs Bike Light"
    const card = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Bike Light' });
  
    // 2. Click "Add to cart" INSIDE that card only
    await card.getByRole('button', { name: 'Add to cart' }).click();
  
    // 3. The same card's button should now say "Remove"
    await expect(card.getByRole('button', { name: 'Remove' })).toBeVisible();
  });


  test('sort by price low to high shows cheapest first', async ({ page }) => {
    // 1. Choose "Price (low to high)"
    await page.getByTestId('product-sort-container').selectOption('lohi');
  
    // 2. The first price on the page should be the cheapest
    await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$7.99');
  });