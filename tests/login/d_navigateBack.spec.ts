import { test, expect } from '../../fixtures';
import { loginData } from '../../test-data/static/login';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';

/*
6. Logout then back-button: after logout, does hitting browser back expose the
inventory page from cache, or does it correctly redirect to login?
A classic session-security gap many apps get wrong.
*/

test.use( {storageState: authState.standard} );

test('Standard User Logging with Navigating Back to Log in Page and Selecting Log in Button', async ({page,inventoryPage,loginPage,}) => {

  await test.step('Standard user lands on the Inventory Page', async () => {
    await page.goto(pageURL.INVENTORY_PAGE);
    await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
  });

  await test.step('Log out and navigate back', async () => {
    await inventoryPage.logOutUser();
    await expect(page).toHaveURL('/');

    await page.goBack();

    // back button must not expose the inventory page: user is sent to login
    await expect(page).toHaveURL('/');

    const myError = await loginPage.getUnauthenticatedAccessError();
    expect(myError).toBe(loginData.security_log_in_after_logout.invalidAccessInventoryPage);
  });
});