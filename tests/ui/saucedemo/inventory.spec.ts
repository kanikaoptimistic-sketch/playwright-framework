import {test,expect} from '@playwright/test';
import { InventoryPage } from '../../../pages/InventoryPage';
import { LoginPage } from '../../../pages/LoginPage';

test.beforeEach('valid user can log in', async ({ page }) => {
    const loginPage=new LoginPage(page);
    await loginPage.open(); 
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);

    await expect (page).toHaveURL(/inventory/);
});

test('adding a product updates the cart badge', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addToCart('Sauce Labs Backpack');

  await expect(inventoryPage.header.cartBadge).toHaveText('1');
});


test('filter finds the right product card', async ({ page }) => {

     // 1. Find the one card that contains "Sauce Labs Bike Light"  
    const  inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.removeButton('Sauce Labs Bike Light')).toBeVisible();
});


  test('sort by price low to high shows cheapest first', async ({ page }) => {
    // 1. Choose "Price (low to high)"

    const inventoryPage=new InventoryPage(page);
    await inventoryPage.sortBy("lohi");
  
    // 2. The first price on the page should be the cheapest
        await expect(inventoryPage.prices.first()).toHaveText('$7.99');
  });