import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';
import { products } from '../../test-data/static/products';



/*
Cart contents match what was added (names and prices in the cart equal the inventory items you clicked)
Data consistency across pages
*/

test.use( {storageState: authState.standard });

test("Cart Content and Price is Consistent In Cart Page", async ( {page, inventoryPage, cartPage} ) => {

    let addedItems: number;

    await test.step("Navigate to Inventroy Page", async () => {
        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
    })

    await test.step("Inventory Page - Add Multiple Items to Cart", async () => {
        addedItems = await inventoryPage.addItemsToCartByName([products.bikelight.name, products.backpack.name]); // array of items
    })

     await test.step("Inventory Page - Cart Icon Badge Count", async () => {
        await expect(inventoryPage.cartIconBadge).toHaveText(String(addedItems)); // cast to string
        await inventoryPage.cartIconLink.click();
        await expect(page).toHaveURL(pageURL.CART_PAGE);
    })

    await test.step("Cart Page - Validate Cart Has Correct Item Count", async () => {
        await expect(cartPage.cartItemCard).toHaveCount(addedItems);
    })

     await test.step('Cart Page - Validate Cart Has Correct Item with Correct Price', async () => {
        await cartPage.validateCartItem(products.bikelight);
        await cartPage.validateCartItem(products.backpack);
    })

})