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


class CheckoutCompletePage {

    readonly page: Page;
    readonly orderCompleteText: Locator;


    constructor(page: Page) {
        //activates browser for t
        this.page = page;
        this.orderCompleteText = page.locator(".complete-header");

    }

}

export { CheckoutCompletePage }