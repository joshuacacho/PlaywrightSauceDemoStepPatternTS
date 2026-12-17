import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';
import { products } from '../../test-data/static/products';
import { checkoutUserData, taxRate } from '../../test-data/static/checkout';


/*
Checkout total math (item total + tax = total on the overview page)
Calculation validation, a classic QA check
*/

test.use( {storageState: authState.standard });

test("Checkout Item Total Is Charging User Correct Price", async ({page, inventoryPage,cartPage, checkoutPage, checkoutOverviewPage}) => {

   // used in more than one step, so declared here
    let totalItemPrices: number;
    let itemsTotal: string;
    let totalTax: string;
   
    await test.step("Navigate to Inventory Page", async () => {
        await page.goto(pageURL.INVENTORY_PAGE);
        await expect(page).toHaveURL(pageURL.INVENTORY_PAGE);
    })

    await test.step("Add Multiple Items to Cart", async () => {
        await inventoryPage.addItemsToCartByName([products.backpack.name, products.bikelight.name, products.bolttshirt.name]);
    })

    await test.step("Navigate to Checkout Overview", async () => {
        await inventoryPage.cartIconLink.click();
        await expect(page).toHaveURL(pageURL.CART_PAGE)
        await cartPage.checkoutButton.click();
        await expect(page).toHaveURL(pageURL.CHECKOUT_PAGE);
        await checkoutPage.checkoutUserInformation(checkoutUserData.firstName,checkoutUserData.lastName,checkoutUserData.postalCode);
        await checkoutPage.continueButton.click();
        await expect(page).toHaveURL(pageURL.CHECKOUT_OVERVIEW_PAGE)
    })

    await test.step("Checkout Overview Page - Validate Total Checkout Price Matches Price Total - Item Price", async () => {

        totalItemPrices = await checkoutOverviewPage.calculateCheckoutItemsTotal();

        const itemTotalText = await checkoutOverviewPage.itemTotal.innerText();
        itemsTotal = itemTotalText.split("Item total: $")[1]; // grab second item indexed

        expect(totalItemPrices).toBeCloseTo(parseFloat(itemsTotal),2); //parseFloat for decimal points
       
    })

    await test.step("Checkout Overview Page - Validate Total Checkout Tax Prices - Total Tax ", async () => {
        
        const itemsTotalTax = await checkoutOverviewPage.tax.innerText();
        totalTax = itemsTotalTax.split("Tax: $")[1]; // grab second item indexed
    
        expect(totalTax).toEqual((parseFloat(itemsTotal) * taxRate.standard).toFixed(2));
        
    })

    await test.step("Checkout Overview Page - Validate Total Checkout Price - Item Total + Total Tax ", async () => {
        
        const grandTotal = await checkoutOverviewPage.total.innerText();
        const total = grandTotal.split("Total: $")[1]; // grab second item indexed
       
        expect(parseFloat(total)).toBeCloseTo(parseFloat(totalTax) + totalItemPrices,2);  //parseFloat for decimal points
        
    }) 

})

