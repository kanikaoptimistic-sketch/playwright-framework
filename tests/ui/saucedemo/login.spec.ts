import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test('valid user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);

  await expect(page).toHaveURL(/inventory/);
});


test('locked out user sees an error',async({page})=>{
const loginPage=new LoginPage(page);
await loginPage.open();
await loginPage.login(process.env.APP_LOCKEDOUT_USER!,process.env.APP_PASSWORD!);
await expect(loginPage.errorMessage).toContainText('locked out');
});

test('login requires a username', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('', '');

  await expect(loginPage.errorMessage).toContainText('Username is required');
});