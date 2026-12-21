import {test,expect} from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import { InventoryPage } from '../../../pages/InventoryPage';
import { CartPage} from '../../../pages/CartPage';
import { CheckOutPage } from '../../../pages/CheckOutPage';


test('user can buy a product end to end',async({page})=>{
const loginPage=new LoginPage(page);
const inventoryPage=new InventoryPage(page);
const cartPage=new CartPage(page);
const checkOutPage=new CheckOutPage(page);
await loginPage.open();
await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);
await inventoryPage.addToCart("Sauce Labs Backpack");
await expect (inventoryPage.header.cartBadge).toHaveText("1");
await inventoryPage.header.openCart();
await expect(cartPage.cartItems).toHaveCount(1);
await cartPage.checkout();
await checkOutPage.fillDetails("Kanika", "Arora", "110034");
await checkOutPage.finish();
await expect(checkOutPage.completeHeader).toHaveText("Thank you for your order!");
});


//Add the empty-field login test -Username is required
test('checkout requires a first name',async({page})=>{
    const loginPage=new LoginPage(page);
    const inventoryPage=new InventoryPage(page);
    const cartPage=new CartPage(page);
    const checkOutPage=new CheckOutPage(page);
    await loginPage.open();
    await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);
    await inventoryPage.addToCart("Sauce Labs Backpack");
    await expect (inventoryPage.header.cartBadge).toHaveText("1");
    await inventoryPage.header.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.checkout();
    await checkOutPage.fillDetails('', '', '');   // submit the form with everything empty
    await expect(checkOutPage.errorMessage).toHaveText('Error: First Name is required');
});