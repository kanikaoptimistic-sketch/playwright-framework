import { test, expect } from '../../../fixtures/pages'; 
import { buildCheckoutDetails } from '../../../test-data/factories';

test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.header.openCart();
    await cartPage.checkout();
  });
  
  test('user can buy a product end to end',{tag:'@smoke'}, async ({ checkoutPage }) => {
    const details = buildCheckoutDetails();                    // all random
    await checkoutPage.fillDetails(details.firstName, details.lastName, details.postalCode);
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
  
  test('checkout requires a first name',{tag:'@regression'}, async ({ checkoutPage }) => {
    const details = buildCheckoutDetails({ firstName: '' });   // random, EXCEPT an empty first name
    await checkoutPage.fillDetails(details.firstName, details.lastName, details.postalCode);
    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
  });
