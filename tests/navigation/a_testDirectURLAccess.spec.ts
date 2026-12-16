import { test, expect } from '../../fixtures';
import { loginData } from '../../test-data/static/login';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';

/*
7. Direct URL access while unauthenticated: can you navigate straight to
/inventory.html without logging in at all?
*/

// Start logged out: no saved session
test.use({ storageState: authState.loggedOut });

test('Attempt Direct URL Access via Unauthenticated Access', async ({ page, loginPage }) => {

  await test.step('Direct access to inventory without logging in', async () => {
    await page.goto(pageURL.INVENTORY_PAGE);

    // redirected back to the login page (auto-retrying assertion)
    await expect(page).toHaveURL('/');

    const myError = await loginPage.getUnauthenticatedAccessError();
    expect(myError).toBe(loginData.security_log_in_after_logout.invalidAccessInventoryPage);
  });
});