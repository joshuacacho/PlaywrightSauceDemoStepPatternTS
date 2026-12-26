/*
    Because fixtures is built from your page objects, so a page object shouldn't import back from it.

    fixtures/index.ts needs CartPage to create cartPage
    CartPage would then need fixtures to get expect

    Each file is waiting on the other. It happens to work now, but it can break later with a confusing undefined error. And it's the same expect either way, so you gain nothing from the detour.

    The rule to remember:

    Writing a test? Import from fixtures.
    Writing a page object? Import from @playwright/test.
*/


import { expect, Page, Locator } from '@playwright/test';
import { products } from '../test-data/static/products'

class ProductDetailsPage {

    readonly page: Page;
    readonly prodName: Locator;
    readonly prodDescription: Locator;
    readonly prodPrice: Locator;
    readonly backToProducts: Locator;

    constructor(page: Page) {
        //activates browser for the entire page
        this.page = page;

        //define items that need to be used to. log in
        
        this.prodName = page.getByTestId("inventory-item-name");
        this.prodDescription = page.getByTestId("inventory-item-desc");
        this.prodPrice = page.getByTestId("inventory-item-price");
        this.backToProducts = page.getByTestId("back-to-products");
    }

    async validatePrdDetailInfo(item: typeof products[keyof typeof products]): Promise<void> {
        await expect(this.prodName).toHaveText(item.name);
        await expect(this.prodDescription).toHaveText(item.description);
        await expect(this.prodPrice).toHaveText(item.price);
    }
}

export { ProductDetailsPage };
