import { readFileSync } from 'fs';
import { test, expect } from '../../../fixtures/pages';
test.use({ storageState: { cookies: [], origins: [] } });

type LoginCase = {
  name: string;
  username: string;
  password: string;
  shouldLogin: boolean;
  error?: string;            // optional: only the failing cases have it
};

const cases: LoginCase[] = JSON.parse(readFileSync('test-data/users.json', 'utf-8'));

for (const c of cases) {
  test(`login: ${c.name}`, async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login(c.username, c.password);

    if (c.shouldLogin) {
     await expect(page).toHaveURL(/inventory/);
    } else {
     await expect(loginPage.errorMessage).toContainText(c.error!);
    }
  });
}