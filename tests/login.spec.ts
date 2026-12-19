import {test,expect } from '@playwright/test';

test('valid user can log in', async ({ page }) => {
  await page.goto('/');                                  // uses baseURL from config
  await page.getByTestId('username').fill(process.env.APP_USER!);
  await page.getByTestId('password').fill(process.env.APP_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Products')).toBeVisible();
});


test('locked out user sees an error',async({page})=>{
await page.goto('/');
await page.getByTestId('username').fill(process.env.APP_LOCKEDOUT_USER!);
await page.getByTestId('password').fill(process.env.APP_PASSWORD!);
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByTestId('error')).toContainText('locked out');
});
