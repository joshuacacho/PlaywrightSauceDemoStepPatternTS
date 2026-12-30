import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';
import { products } from '../../test-data/static/products';
import { checkoutUserData, orderConfirmText } from '../../test-data/static/checkout';

/*
End-to-end happy path: proves the full purchase flow completes.
Content validation (cart items, totals, field errors) lives in separate focused specs.
*/


test.use( {storageState: authState.standard} );

test("End to End Full Checkout Happy Path", async ( {page , inventoryPage, cartPage, checkoutPage, checkoutOverviewPage, checkoutCompletePage }) => {

    await test.step("Navigate to inventory Page", async () => {
        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE)
    })

    await test.step("Inventory Page - Add specific items to the cart", async () => {
        await inventoryPage.addItemsToCartByName([products.backpack.name, products.fleeceJacket.name,products.onesie.name]);
    })

    await test.step("Inventory Page - Select Cart Icon Link", async () => {
        await inventoryPage.cartIconLink.click();
        await expect(page).toHaveURL(pageURL.CART_PAGE);
    })

    await test.step("Your Cart Page - Select Checkout Button", async () => {
        await cartPage.checkoutButton.click();
        await expect(page).toHaveURL(pageURL.CHECKOUT_PAGE);
    })

    await test.step("Checkout Page(s) - Enter Your Information", async () => {
        await checkoutPage.checkoutUserInformation(checkoutUserData.firstName, checkoutUserData.lastName, checkoutUserData.postalCode);
        await checkoutPage.continueButton.click();
         await expect(page).toHaveURL(pageURL.CHECKOUT_OVERVIEW_PAGE);
    })

    await test.step("Checkout Overview Page - Select Finish Button", async () => {
        await checkoutOverviewPage.finishButton.click();
        await expect(page).toHaveURL(pageURL.CHECKOUT_COMPLETE_PAGE);
    })

    await test.step("Checkout Complete Page - Validate Order Confirmation Text", async () => {
        await expect(checkoutCompletePage.orderCompleteText).toHaveText(orderConfirmText.orderConfirmationMessage);
    })


})