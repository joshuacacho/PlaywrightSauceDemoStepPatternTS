/*
    Because fixtures is built from your page objects, so a page object shouldn't import back from it.

    fixtures/index.ts needs CartPage to create cartPage
    CartPage would then need fixtures to get expect

    Each file is waiting on the other. It happens to work now, but it can break later with a confusing undefined error. And it's the same expect either way, so you gain nothing from the detour.

    The rule to remember:

    Writing a test? Import from fixtures.
    Writing a page object? Import from @playwright/test.
*/


import type { Page, Locator } from '@playwright/test';
import { checkoutPageData } from '../test-data/static/checkout';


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

    async checkoutUserInformation(firstName : string, lastName : string, postalCode : string): Promise<void> {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    async checkoutStep1FieldValidation(fieldToLeaveEmpty: CheckoutField): Promise<void> {
        const data = checkoutPageData.cp_invalid_user_data;

        await this.resetCheckoutFormFields();

        // 'null' means leave all three fields empty, so fill nothing
        if (fieldToLeaveEmpty !== 'null') {
            if (fieldToLeaveEmpty !== 'firstName')  await this.firstName.fill(data.firstName);
            if (fieldToLeaveEmpty !== 'lastName')   await this.lastName.fill(data.lastName);
            if (fieldToLeaveEmpty !== 'postalCode') await this.postalCode.fill(data.postalCode);
        }

        await this.continueButton.click();
    }


    async resetCheckoutFormFields(): Promise<void> {

        // reset form so earlier steps can't leak values into this one
        await this.firstName.fill('');
        await this.lastName.fill('');
        await this.postalCode.fill('');
        
    }

    async getErrorMessage(): Promise<string | null> {
        return this.errorMessage.textContent();
    }

}

export { CheckOutPage };
