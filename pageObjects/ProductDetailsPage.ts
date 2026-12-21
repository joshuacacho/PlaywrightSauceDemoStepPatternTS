import { expect } from '../fixtures';
import type { Page, Locator } from '@playwright/test';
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
