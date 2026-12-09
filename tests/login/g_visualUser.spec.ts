import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';


/*
test.step — gives you a stepped trace/report in Playwright's UI, so failures point at "Check refund eligibility" instead of a stack trace into some 400-line test (linear scripting).
*/

/*
User                        | Login          | Known behavior / bugs
-----------------------------------------------------------------------------------------------------
visual_user                   | Succeeds       | Purely cosmetic — several icons appear tilted or
                              |                | misplaced. No functional breakage.
*/


// Run this file as the visual user (session saved by auth.setup.ts)
test.use({ storageState: '.auth/visual.json' });

test('visual_user lands on the inventory page', async ({ page, inventoryPage }) => {
  await page.goto(pageURL.INVENTORY_PAGE);

  await expect(inventoryPage.applogo).toBeVisible();
  await expect(inventoryPage.cartIconLink).toBeVisible();
});