import { test, expect } from '../../../fixtures/pages'; 

test.beforeEach('valid user can log in', async ({ page,loginPage }) => {
    await loginPage.open(); 
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);

    await expect (page).toHaveURL(/inventory/);
});

test('adding a product updates the cart badge', async ({inventoryPage }) => {
  await inventoryPage.addToCart('Sauce Labs Backpack');

  await expect(inventoryPage.header.cartBadge).toHaveText('1');
});


test('filter finds the right product card', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.removeButton('Sauce Labs Bike Light')).toBeVisible();
});


  test('sort by price low to high shows cheapest first', async ({ inventoryPage }) => {
    await inventoryPage.sortBy("lohi");
  
    await expect(inventoryPage.prices.first()).toHaveText('$7.99');
  });