import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';
import { checkoutUserData, checkoutPageData } from '../../test-data/static/checkout';
import { products } from '../../test-data/static/products';

/*
Problem user checkout (last name can't be filled)
We want to check
1. Last Name is empty after you fill it in. This is the bug itself, so it's the most important one. Check it before clicking Continue.
2. The error says "Last Name is required" after you click Continue. This rules out the ZIP code and First Name as the reason.
3. The URL is still step one. The user can't get any further.
*/

/*
NOTE - Read it as a story: we typed a last name, it disappeared, so the site complained and wouldn't let us continue.
*/

test.use( {storageState: authState.problem} );

test("Known bug: problem_user cannot check out because last name does not save", async ( {page , inventoryPage, cartPage, checkoutPage }) => {

    await test.step("Navigate to inventory Page", async () => {
        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE)
    })

    await test.step("Inventory Page - Add Any Items to Cart", async () => {
        await inventoryPage.addItemsToCartByName([products.backpack.name]);
    })

    await test.step("Inventory Page - Select Cart Icon Link", async () => {
        await inventoryPage.cartIconLink.click();
        await expect(page).toHaveURL(pageURL.CART_PAGE);
    })

    await test.step("Your Cart Page - Select Checkout Button", async () => {
        await cartPage.checkoutButton.click();
        await expect(page).toHaveURL(pageURL.CHECKOUT_PAGE);
    })

    await test.step("Checkout Page(s) - Enter Your Information and Ensure Last Name is Still Blank (the Bug)", async () => {
        // Last Name is empty after you fill it in. This is the bug itself, so it's the most important one. Check it before clicking Continue.
        await expect(checkoutPage.lastName).toHaveValue(''); 
        await checkoutPage.checkoutUserInformation(checkoutUserData.firstName, checkoutUserData.lastName, checkoutUserData.postalCode);
        await expect(checkoutPage.lastName).toHaveValue('');  // the bug
        
        
    })

    await test.step("Checkout Page(s) - Validate Last Name Field is Blank After Continue", async () => {
        await checkoutPage.continueButton.click();
        // Last Name Check it after clicking Continue.
        await expect(checkoutPage.lastName).toHaveValue(''); 
    })

    await test.step("Checkout Page(s) - Validate Last Name Field Error Does Appear", async () => {

        // The error says "Last Name is required" after you click Continue. This rules out the ZIP code and First Name as the reason.
        await expect.soft(checkoutPage.errorMessage).toHaveText(checkoutPageData.error_message.lastNameErrorMessage);
    })


    //Put this last
    await test.step("Checkout Page(s) - Validate Checkout Step 2 Does Not Appears", async () => {
        //The error says "Last Name is required" after you click Continue. This rules out the ZIP code and First Name as the reason.
        await expect.soft(page).toHaveURL(pageURL.CHECKOUT_PAGE)
        await expect.soft(page).not.toHaveURL(pageURL.CHECKOUT_OVERVIEW_PAGE)
    })

    
    


})