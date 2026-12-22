import { test, expect } from '../../../fixtures/pages'; 

test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.header.openCart();
    await cartPage.checkout();
  });
  
  test('user can buy a product end to end', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails('Kanika', 'Arora', '110034');
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
  
  test('checkout requires a first name', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails('', '', '');
    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });
