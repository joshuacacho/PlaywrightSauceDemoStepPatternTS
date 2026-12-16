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