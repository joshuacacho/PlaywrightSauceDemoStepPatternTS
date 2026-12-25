import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';
import { products } from '../../test-data/static/products';



/*
Remove from cart on the cart page and "Continue Shopping"
*/

test.use( {storageState: authState.standard });


test("Remove Items From Cart", async ( { page, inventoryPage, cartPage }) => {

    await test.step("Inventory Page - Navigate to Inventory Page", async () => {
        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
    })

    await test.step("Inventory Page - Add Specific Items to Cart", async () => {
        await inventoryPage.addItemsToCartByName([products.bikelight.name, products.backpack.name]);
        await inventoryPage.cartIconLink.click();
        await expect(page).toHaveURL(pageURL.CART_PAGE);
    })

    await test.step("Cart Page - Validate Before Removal of Any Items", async () => {
       await expect(cartPage.cartItemCard).toHaveCount(2);
       await cartPage.validateCartItem(products.bikelight); // ensure bikelight item is in cart
       await cartPage.validateCartItem(products.backpack); // ensure backpack item is in cart
    })

    await test.step("Cart Page - Remove One Item From Cart", async () => {
        await cartPage.removeCartItem(products.bikelight)
    })

    await test.step("Cart Page - Validate Count After Removal gi push of One Item", async () => {
       await expect(cartPage.cartItemCard).toHaveCount(1);
       await cartPage.validateCartItem(products.backpack); // ensure backpack item remains in cart
    })

    await test.step("Cart Page - Remove the Last Item From the Cart", async () => {
        await cartPage.removeCartItem(products.backpack)
    })

    await test.step("Cart Page - Validate Count After Last Removed Item", async () => {
        await expect(cartPage.cartItemCard).toHaveCount(0);
    })

    await test.step("Cart Page - Click Continue Shopping Button and Validate on Inventory Page", async () => {
        await cartPage.continueShoppingButton.click();
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
    })



})
