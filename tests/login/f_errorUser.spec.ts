import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';

/*
User       | Login    | Known behavior / bugs
------------------------------------------------------------------
error_user | Succeeds | Sorting is broken, shows an error notification.
           |          | Checkout: last name field can't be entered, but
           |          | still allows proceeding; the transaction ultimately
           |          | can't be completed.
           |          | Some items can't be added or removed.
*/

// Run this file as error_user (session saved by auth.setup.ts)
test.use({ storageState: '.auth/error.json' });

test('error_user lands on the inventory page', async ({ page, inventoryPage }) => {
  await page.goto(pageURL.INVENTORY_PAGE);

  await expect(inventoryPage.applogo).toBeVisible();
  await expect(inventoryPage.cartIconLink).toBeVisible();
});