import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';
import { products } from '../../test-data/static/products';


/*
Cart keeps its items after a page refresh (badge count, item names and prices)
*/


test.use( {storageState: authState.standard });

test("Cart keeps its items after a page refresh (badge count, item names and prices)", async ( { page, inventoryPage, cartPage }) => {

    let addedItems : number;

    await test.step("Navigate to Inventory Page", async () => {
        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
    })

    await test.step("Inventory Page - Add Specific Items to Cart", async () => {
        addedItems = await inventoryPage.addItemsToCartByName([products.backpack.name, products.fleeceJacket.name, products.onesie.name])
    })

    await test.step("Inventory Page - Select Cart Icon To Navigate to Cart Page", async () => {
        await inventoryPage.cartIconLink.click();
        await expect(page).toHaveURL(pageURL.CART_PAGE);
    })

    await test.step("Cart Page - Check Badge Count, Items in Cart and Contents Before Refresh", async () => {
         await expect(cartPage.cartIconBadge).toHaveText(String(addedItems));

         await expect(cartPage.cartItemCard).toHaveCount(addedItems);

         await cartPage.validateCartItem(products.backpack);
         await cartPage.validateCartItem(products.fleeceJacket);
         await cartPage.validateCartItem(products.onesie);
    })

    await test.step("Cart Page - Refresh Cart Page", async () => {
        await page.reload();
        await expect(page).toHaveURL(pageURL.CART_PAGE);
    })

    await test.step("Cart Page - Validate Cart Icon Badge Count Post Refresh", async () => {
        await expect(cartPage.cartIconBadge).toHaveText(String(addedItems));
    })

    await test.step("Cart Page - Validate Cart Items Count Post Refresh", async () => {
        await expect(cartPage.cartItemCard).toHaveCount(addedItems);
    })

    await test.step('Cart Page - Validate Item Names and Prices Post Refresh', async () => {
        await cartPage.validateCartItem(products.backpack);
        await cartPage.validateCartItem(products.fleeceJacket);
        await cartPage.validateCartItem(products.onesie);
    })
})