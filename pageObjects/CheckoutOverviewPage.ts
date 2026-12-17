import  { expect } from '../fixtures';
import type { Page, Locator } from '@playwright/test';


class CheckoutOverviewPage {

    readonly page: Page;
    readonly finishButton: Locator;
    readonly cartItemCard: Locator;
    readonly prodDescription: Locator;
    readonly prodPrice: Locator;
    readonly itemTotal: Locator;


    constructor(page: Page) {
        //activates browser for t
        this.page = page;
        this.finishButton = page.getByRole("button", { name: "Finish"});
        this.cartItemCard = page.locator(".cart_item_label");
        this.prodDescription = page.locator(".inventory_item_name");
        this.prodPrice = page.locator(".inventory_item_price");
        this.itemTotal = page.locator(".summary_subtotal_label");
    }

    async validateCheckOutItem(product: {name: string; price: string}) {
        const row = this.cartItemCard.filter( {hasText: product.name});

        await expect(row.locator(this.prodDescription)).toHaveText(product.name);
        await expect(row.locator(this.prodPrice)).toHaveText(product.price);
    }
}

export { CheckoutOverviewPage }