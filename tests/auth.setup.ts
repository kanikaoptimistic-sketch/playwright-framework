import { test as setup, expect } from '@playwright/test';

const userFile  = 'playwright/.auth/user.json';
const adminFile = 'playwright/.auth/admin.json';

// ---------- Test 1: standard user ----------
setup('login as standard user', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: userFile });
});   // 👈 test 1 ends here

// ---------- Test 2: admin ----------
setup('login as admin', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('performance_glitch_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/inventory/, { timeout: 15000 });

  await page.context().storageState({ path: adminFile });
});   // 👈 test 2 ends here