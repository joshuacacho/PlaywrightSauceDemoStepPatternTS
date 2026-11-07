import type { Page, Locator } from '@playwright/test';

class CartPage {

    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        //activates browser for the entire page
        this.page = page;

        //define items that need to be used to. log in
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });

    }
}

export { CartPage };
