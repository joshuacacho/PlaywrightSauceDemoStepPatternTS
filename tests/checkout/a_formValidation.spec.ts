import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { checkoutPageData } from '../../test-data/static/checkout';
import { authState } from '../../test-data/static/authStates';

/*
12. Checkout form validation: empty first name / last name / postal code.
Does it block submission with the right error per missing field?
*/

test.use( {storageState: authState.standard} );

test('Verify Checkout Cart Information All Fields', async ({ page, inventoryPage, cartPage, checkoutPage }) => {

  await page.goto(pageURL.INVENTORY_PAGE);

  await test.step('Setup: add items and open checkout', async () => {
    await inventoryPage.addRandomItemsToCart(3);
    await inventoryPage.cartIconLink.click();
    await cartPage.checkoutButton.click();
  });

  await test.step('Verify No First Name Field Error Message', async () => {
    await checkoutPage.checkoutStep1FieldValidation('firstName');
    console.log(await checkoutPage.getErrorMessage());
    await expect(checkoutPage.errorMessage).toHaveText(checkoutPageData.error_message.firstNameErrorMessage);
  });

  await test.step('Verify No Last Name Field Error Message', async () => {
    await checkoutPage.checkoutStep1FieldValidation('lastName');
    console.log(await checkoutPage.getErrorMessage());
    await expect(checkoutPage.errorMessage).toHaveText(checkoutPageData.error_message.lastNameErrorMessage);
  });

  await test.step('Verify No Postal Code Field Error Message', async () => {
    await checkoutPage.checkoutStep1FieldValidation('postalCode');
    console.log(await checkoutPage.getErrorMessage());
    await expect(checkoutPage.errorMessage).toHaveText(checkoutPageData.error_message.postalCodeErrorMessage);
  });

  await test.step('Verify No Fields', async () => {
    await checkoutPage.checkoutStep1FieldValidation('null');
    console.log(await checkoutPage.getErrorMessage());
    await expect(checkoutPage.errorMessage).toHaveText(checkoutPageData.error_message.firstNameErrorMessage);
  });
});