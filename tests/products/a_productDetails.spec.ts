import { test, expect } from '../../fixtures';
import { authState } from '../../test-data/static/authStates';
import { pageURL } from '../../test-data/static/pageURLs'
import { products } from '../../test-data/static/products'


// Log in as the Standard User
test.use({ storageState: authState.standard });


test("Check Inventory Product Details Description", async ( {page, inventoryPage, producetDetailsPage} ) =>   {

    await page.goto(pageURL.INVENTORY_PAGE);
    await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);

    await test.step("Inventory Page - Select Sauce Labs Backpack", async () => {
        await inventoryPage.selectProductName(products.backpack.name);
        await expect(page).toHaveURL(pageURL.INVENTORY_ITEM_PAGE + products.backpack.id);
    })

    await test.step("Validate Product Details Page - Product Information", async () => {
        await producetDetailsPage.validatePrdDetailInfo(products.backpack);
        await producetDetailsPage.backToProducts.click();
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
    })
})
