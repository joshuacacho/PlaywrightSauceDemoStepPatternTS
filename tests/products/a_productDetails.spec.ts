import { test, expect } from '../../fixtures';
import { authState } from '../../test-data/static/authStates';
import { pageURL } from '../../test-data/static/pageURLs'
import { products } from '../../test-data/static/products'


// Log in as the Standard User
test.use({ storageState: authState.standard });

for (const productDetails of Object.values(products)) {

    test(`Check Inventory Product Details Description ${productDetails.name}`, async ( {page, inventoryPage, producetDetailsPage} ) =>   {

        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);

        await test.step("Inventory Page - Select Sauce Labs Backpack", async () => {
            await inventoryPage.selectProductName(productDetails.name);
            await expect(page).toHaveURL(pageURL.INVENTORY_ITEM_PAGE + productDetails.id);
        })

        await test.step("Validate Product Details Page - Product Information", async () => {
            await producetDetailsPage.validatePrdDetailInfo(productDetails);
            await producetDetailsPage.backToProducts.click();
            await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
        })
    })
}
