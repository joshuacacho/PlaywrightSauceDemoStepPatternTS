import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';
import { loginData } from '../../test-data/static/login';
import { products } from '../../test-data/static/products'

/*
Logout from the menu ends the session from different pages
*/

const errorMessage = loginData.security_log_in_after_logout;

const pages = [
  { name: 'Inventory Page', url: pageURL.INVENTORY_PAGE, expected: errorMessage.invalidAccessInventoryPage },
  // product, cart and checkout go here
  { name: 'Product Page', url: pageURL.INVENTORY_ITEM_PAGE + products.bikelight.id, expected: errorMessage.invalidAccessProductPage },
  { name: 'Cart Page', url: pageURL.CART_PAGE, expected: errorMessage.invalidAccessCartPage },
  { name: 'Checkout Page', url: pageURL.CHECKOUT_PAGE, expected: errorMessage.invalidAccessInitialCheckoutPage },
];

test.use( {storageState: authState.standard });

for (const navigationPage of pages) {

    test(`Log out from Different Pages ${navigationPage.name}`, async ( { page, loginPage, inventoryPage, cartPage } ) => {

        await test.step(`Navigate to ${navigationPage.name}`, async () => {
            await page.goto(navigationPage.url);
            await expect(page).toHaveURL(navigationPage.url);
        })

        await test.step(`${navigationPage.name} - Log out Takes User to Log in Page`, async () => {
            await inventoryPage.selectHamburgerMenuItem("Logout");
            await expect(page).toHaveURL(pageURL.LOG_IN_PAGE);
        })

        await test.step(`Validate ${navigationPage.name} Session has Ended`, async () => {
            await page.goto(navigationPage.url);
            await expect(page).toHaveURL(pageURL.LOG_IN_PAGE);
            await expect(loginPage.loginError).toHaveText(navigationPage.expected);
        })
    })
}

