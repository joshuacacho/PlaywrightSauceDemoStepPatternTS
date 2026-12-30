import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';

/*
Reset App State from the menu clears the cart
*/

test.use( {storageState: authState.standard });

test("Reset App State - Resets Cart Icon Count and [Remove from Cart] Button", async ( {page, inventoryPage, cartPage}) => {

    await test.step("Navigate to Inventory Page", async () => {
        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
    })

    await test.step("Add 3 Random Items to Cart", async () => {
        await inventoryPage.addRandomItemsToCart(3);
    })

    await test.step("Ensure 3 items added to the cart", async () => {
        await expect(inventoryPage.cartIconBadge).toHaveText('3');
        await expect(cartPage.removeButton).toHaveCount(3); //ensure there are 3 remove items from cart buttons
    })

    await test.step("Reset App From Hamburger Menu", async () => {
        await inventoryPage.selectHamburgerMenuItem("Reset App State");
    })

    await test.step("Validate Badge Count Returns to 0 after Reset App State", async () => {
        await expect(inventoryPage.cartIconBadge).toHaveCount(0)
    })

    await test.step("Validate All Buttons Show Add to Cart", async () => {

        /* MY SOLUTION BUT CAN BE FLAKY 
            That version does handle any number of products, so you're right that it avoids the hardcoded 6. It has two weak spots, though:

            It reads the buttons once. If they take a moment to change after the reset, it sees the old text and fails at random.
            It can pass when it shouldn't. It only checks that "Remove" isn't there, so it also passes if the list is empty or the button text changes to something like "Remove item".
        */
        // const addToCartButtonText = await inventoryPage.buttonsInventory.allInnerTexts();
        // expect(addToCartButtonText).not.toContain(inventoryButtonText.button_names.REMOVE);

        /*BETTER SOLUTION NOT FLAKY*/
        const totalProducts = await inventoryPage.inventoryItemCard.count();
        // console.log(totalProducts);
        await expect.soft(cartPage.removeButton).toHaveCount(0);
        await expect.soft(inventoryPage.addToCartButton).toHaveCount(totalProducts);
    })
})