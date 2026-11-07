import { test, expect } from '../pageObjects/pageObjectFixtures';
import { addRandomItemstoCartXTimes } from '.././pageObjects/helpers/loggedInUsers';
import { checkoutStep1FieldValidation, getErrorMessage } from '.././pageObjects/helpers/checkoutPage';
import { LoggedInPage } from "..//pageObjects/loggedInPage";
import { CartPage } from "..//pageObjects/cartPage";
import { pageURL } from "../tests/testData/pageURLs";
import { loginData } from "../tests/testData/login";
import { CheckOutPage1 } from '../pageObjects/checkOutPage1';
import { checkoutPage } from '..//tests/testData/checkoutPage';



/*
test.step — gives you a stepped trace/report in Playwright's UI, so failures point at "Check refund eligibility" instead of a stack trace into some 400-line test (linear scripting).
*/

/*
12. Checkout form validation — empty first name/last name/postal code fields, does it block submission with the right error per missing field?
Want to start with the login suite (1–7) first, structuring it the same way you've been doing — page object + reusable step helpers — or jump straight to something else on this list?
*/



test('Verify Checkout Cart Information All Fields', async ({ loggedInPage }) => {

  const { userLoggedInPage, page } = loggedInPage;
  let itemsToCart: number, errorMessageText: string | null;
  const cartCheckOutPage = new CheckOutPage1(page);

  await page.goto(loginData.BASE_URL + pageURL.INVENTORY_PAGE);


  await test.step("Setup: add items and open checkout", async () => {

    // add 3 items to the cart
    itemsToCart = 3
    await addRandomItemstoCartXTimes(userLoggedInPage, itemsToCart);

    const loggedIn = new LoggedInPage(page);
    const cartPage = new CartPage(page);
    await loggedIn.cartIconLink.click();
    await cartPage.checkoutButton.click();

  });

  await test.step('Verify No First Name Field Error Message', async () => {

    //new method to use for check out step one first name, last name and zip postal code
    await checkoutStep1FieldValidation(cartCheckOutPage, "firstName");

    errorMessageText = await getErrorMessage(cartCheckOutPage)
    console.log(errorMessageText);

    // toHaveText is a Locator assertion, so it goes on the error element (it can't be called on a string)
    await expect(cartCheckOutPage.errorMessage).toHaveText(checkoutPage.error_message.firstNameErrorMessage);
    await page.pause();

  });


  await test.step('Verify No Last Name Field Error Message', async () => {

    //new method to use for check out step one first name, last name and zip postal code
    await checkoutStep1FieldValidation(cartCheckOutPage, "lastName");

    errorMessageText = await getErrorMessage(cartCheckOutPage)
    console.log(errorMessageText);

    await expect(cartCheckOutPage.errorMessage).toHaveText(checkoutPage.error_message.lastNameErrorMessage);
    await page.pause();

  });

  await test.step('Verify No Postal Code Field Error Message', async () => {

    //new method to use for check out step one first name, last name and zip postal code
    await checkoutStep1FieldValidation(cartCheckOutPage, "postalCode");

    errorMessageText = await getErrorMessage(cartCheckOutPage)
    console.log(errorMessageText);

    await expect(cartCheckOutPage.errorMessage).toHaveText(checkoutPage.error_message.postalCodeErrorMessage);
    await page.pause();

  });

  await test.step('Verify No Fields', async () => {

    //new method to use for check out step one first name, last name and zip postal code
    await checkoutStep1FieldValidation(cartCheckOutPage, "null");

    errorMessageText = await getErrorMessage(cartCheckOutPage)
    console.log(errorMessageText);

    await expect(cartCheckOutPage.errorMessage).toHaveText(checkoutPage.error_message.firstNameErrorMessage);
    await page.pause();

  });

});
