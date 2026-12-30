import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { sorted_lists } from '../../test-data/static/sortedLists';
import { InventoryPage } from '../../pageObjects/InventoryPage';
import { authState } from '../../test-data/static/authStates';

/*
User       | Login    | Known behavior / bugs
------------------------------------------------------------------
error_user | Succeeds | Sorting is broken, shows an error notification.
           |          | Checkout: last name field can't be entered, but
           |          | still allows proceeding; the transaction ultimately
           |          | can't be completed.
           |          | Some items can't be added or removed.
*/

/*
4 setup tests: the chromium project depends on setup, so Playwright first runs fixtures/auth.setup.ts. That file logs in all four users (standard, visual, problem, error) and saves their .auth/*.json sessions.

1 spec test: error_user lands on the inventory page.
*/

// Run this file as error_user (session saved by auth.setup.ts)
 test.use({ storageState: authState.error });

 

test('error_user lands on the inventory page', async ({ page, inventoryPage }) => {

  let windowText : string;
  let alertType : string;
  let alertMessage : string;
  


  await test.step('Go to Invetory Page and Ensure User is On it', async () => {
     
   await page.goto(pageURL.INVENTORY_PAGE);
   await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);

    await expect(inventoryPage.applogo).toBeVisible();
    await expect(inventoryPage.cartIconLink).toBeVisible();
  })

  await test.step('Verify Z to A sorting is broken', async () => {
   

     // if you do this the alert goes away immeidately so we can never confirm it
         // await alertLink.click();

      // so in playwright documentation you can do the following (YOU CLICK ON THE LINK TO BRING UP THE ALERT AFTER)
         // 1. Listen for the Dialog Event
         // 2. Grab all information you want to gather
         // 3. Accept the alert if you want
         // 4. .... anything else you want
      page.once('dialog', async (dialog) => {
         windowText = dialog.message();
         alertType = dialog.type();
         await dialog.accept();  
      });

      // now select the z to a sorting value
      await inventoryPage.sortList("za");

      // now log the message grabbed from above
      await expect.poll(() => windowText).not.toBe('');
      console.log(alertType, windowText);

      alertMessage = '';
      await validateErrorUserSorting(inventoryPage);

  })

  await test.step('Verify Low to Hi sorting is broken', async () => {
   
      page.once('dialog', async (dialog) => {
         windowText = dialog.message();
         alertType = dialog.type();
         await dialog.accept();  
      });

      // now select the z to a sorting value
      await inventoryPage.sortList("lohi");

      // now log the message grabbed from above
      await expect.poll(() => windowText).not.toBe('');
      console.log(alertType, windowText);

      alertMessage = '';
      await validateErrorUserSorting(inventoryPage);

  })

  await test.step('Verify Hi to Low sorting is broken', async () => {
   
      page.once('dialog', async (dialog) => {
         windowText = dialog.message();
         alertType = dialog.type();
         await dialog.accept();  
      });
      

      // now select the z to a sorting value
      await inventoryPage.sortList("hilo");

      // now log the message grabbed from above
      await expect.poll(() => windowText).not.toBe('');
      console.log(alertType, windowText);

      alertMessage = '';
      await validateErrorUserSorting(inventoryPage);

  })
 
});

// helper functon to validate redundancy of sorted lists
async function validateErrorUserSorting(inventoryPage: InstanceType<typeof InventoryPage>):Promise<void> {
  const items = await inventoryPage.getSortedItemList();
  expect(items).not.toEqual(sorted_lists.z_a_sorted_list);
  expect(items).toEqual(sorted_lists.a_z_sorted_list);
}

