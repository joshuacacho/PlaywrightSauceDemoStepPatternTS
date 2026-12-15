import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';

/*
User          | Login    | Known behavior / bugs
------------------------------------------------------------------
standard_user | Succeeds | Clean baseline, nothing intentionally broken.
*/

// standard_user is the default session (.auth/standard.json), so no test.use needed

test.use( {storageState: authState.standard} );

test('Verify Standard UI Nothing Broken - opposite of problem_user Problem Which Should Work', async ({ page }) => {

  await test.step('Standard User lands on the Inventory Page and URL is correct', async () => {
    await page.goto(pageURL.INVENTORY_PAGE);
    await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
  });
});