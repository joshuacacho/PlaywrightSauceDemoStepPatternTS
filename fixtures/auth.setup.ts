import { test as setup } from '@playwright/test';
import { sessionUsers } from '../test-data/static/authStates';

for (const [username, file] of Object.entries(sessionUsers)) {
  setup(`authenticate ${username}`, async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(process.env.SAUCE_PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');
    await page.context().storageState({ path: file });
  });
}