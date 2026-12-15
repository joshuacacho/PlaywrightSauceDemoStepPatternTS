import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { sorted_lists } from '../../test-data/static/sortedLists';
import { authState } from '../../test-data/static/authStates';

test.use( {storageState: authState.standard} );

test('Verify Sort Selection for Items on Inventory Page', async ({ page, inventoryPage }) => {

  await page.goto(pageURL.INVENTORY_PAGE);

  await test.step('Verify Name (Z to A). Sort Selection - value=za', async () => {
    await inventoryPage.sortList('za');
    const items = await inventoryPage.getSortedItemList();
    expect(items).toEqual(sorted_lists.z_a_sorted_list);
  });

  await test.step('Verify Name (A to Z). Sort Selection - value=az', async () => {
    await inventoryPage.sortList('az');
    const items = await inventoryPage.getSortedItemList();
    expect(items).toEqual(sorted_lists.a_z_sorted_list);
  });

  await test.step('Verify Price (low to high). Sort Selection - value=lohi', async () => {
    await inventoryPage.sortList('lohi');
    const items = await inventoryPage.getSortedItemList();
    expect(items).toEqual(sorted_lists.lo_hi_sorted_list);
  });

  await test.step('Verify Price (high to low). Sort Selection - value=hilo', async () => {
    await inventoryPage.sortList('hilo');
    const items = await inventoryPage.getSortedItemList();
    expect(items).toEqual(sorted_lists.hi_lo_sorted_list);
  });
});