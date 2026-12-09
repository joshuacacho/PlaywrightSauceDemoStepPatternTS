//Checkout Step One Page Objects

import type { Page, Locator } from '@playwright/test';
import { checkoutPage } from '../test-data/static/checkout';
import { toMessage } from '../utils/errorUtils';

// which required field to leave empty; "null" (string, as in the original) leaves all three empty
export type CheckoutField = 'firstName' | 'lastName' | 'postalCode' | 'null';


class CheckOutPage {

    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        //activates browser for the entire page
        this.page = page;

        //define items that need to be used to. log in
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.errorMessage = page.locator("h3[role='alert']");

    }

    async checkoutStep1FieldValidation(fieldName: CheckoutField): Promise<void> {
        try {

            await this.resetCheckoutFormFields();

            if (fieldName == "firstName") {
                await this.lastName.fill(checkoutPage.cp_invalid_user_data.lastName);
                await this.postalCode.fill(checkoutPage.cp_invalid_user_data.postalCode);
            }

             if (fieldName == "lastName") {
               await this.firstName.fill(checkoutPage.cp_invalid_user_data.firstName);
               await this.postalCode.fill(checkoutPage.cp_invalid_user_data.postalCode);
            }

             if (fieldName == "postalCode") {
                await this.firstName.fill(checkoutPage.cp_invalid_user_data.firstName);
                await this.lastName.fill(checkoutPage.cp_invalid_user_data.lastName);
            }

             if (fieldName == "null") {
                //intenionally null so we dont enter anything (no fields have information in them)
                //select checkoutbutton directly
            }

            await this.continueButton.click();

        } catch (error) {
            const message = `checkoutStep1FieldValidation failed: could not input some field value(s). ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }


    async resetCheckoutFormFields(): Promise<void> {

        try {
             // reset form so earlier steps can't leak values into this one
            await this.firstName.fill('');
            await this.lastName.fill('');
            await this.postalCode.fill('');
        } catch (error) {
            const message = `resetCheckoutFormFields failed: could not clear checkout step one fields. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
         }

    }

     async getErrorMessage(): Promise<string | null> {
        try {

            const errorMessageText = await this.errorMessage.textContent();

            return errorMessageText;

        } catch (error) {
            const message = `getErrorMessage failed: could not get error message. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }

}

export { CheckOutPage };
