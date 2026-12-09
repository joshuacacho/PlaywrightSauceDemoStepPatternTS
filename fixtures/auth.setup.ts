import { test as setup } from '@playwright/test';

const users = [
  { name: 'standard_user', file: '.auth/standard.json' },
  { name: 'visual_user',   file: '.auth/visual.json' },
  { name: 'problem_user',  file: '.auth/problem.json' },
  { name: 'error_user',    file: '.auth/error.json' },
];

for (const user of users) {
  setup(`authenticate ${user.name}`, async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(user.name);
    await page.getByPlaceholder('Password').fill(process.env.SAUCE_PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');
    await page.context().storageState({ path: user.file });
  });
}