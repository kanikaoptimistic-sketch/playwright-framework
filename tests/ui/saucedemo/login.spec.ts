import { test, expect } from '../../../fixtures/pages'; 
test.use({ storageState: { cookies: [], origins: [] } });

test('valid user can log in',{tag:'@smoke'}, async ({ loginPage,page }) => {
  await loginPage.open();
  await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);

  await expect(page).toHaveURL(/inventory/);
});


test('locked out user sees an error',async({loginPage})=>{
await loginPage.open();
await loginPage.login(process.env.APP_LOCKEDOUT_USER!,process.env.APP_PASSWORD!);
await expect(loginPage.errorMessage).toContainText('locked out');
});

test('login requires a username', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login('', '');

  await expect(loginPage.errorMessage).toContainText('Username is required');
});