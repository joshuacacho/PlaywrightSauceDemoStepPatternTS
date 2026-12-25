import { expect } from '../fixtures';
import type { Page, Locator } from '@playwright/test';

class CartPage {

    readonly page: Page;
    readonly cartItemCard: Locator;
    readonly prodDescription: Locator;
    readonly prodPrice: Locator;
    readonly removeButton: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        //activates browser for the entire page
        this.page = page;

        //define items that need to be used to. log in
        
        this.cartItemCard = page.locator(".cart_item");
        this.prodDescription = page.locator(".inventory_item_name");
        this.prodPrice = page.locator(".inventory_item_price");
        this.removeButton = page.getByRole('button', { name: 'Remove'});
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = page.getByRole('button', {name: 'Continue Shopping'});
    
    }

    async removeCartItem(product: {name: string; price: string}) : Promise<void> {
        const row = this.cartItemCard.filter({hasText: product.name});
        await row.locator(this.removeButton).click();
    }

    async validateCartItem(product: {name: string; price: string}) : Promise<void> {
        const row = this.cartItemCard.filter({hasText: product.name});

        await expect(row.locator(this.prodDescription)).toHaveText(product.name);
        await expect(row.locator(this.prodPrice)).toHaveText(product.price);
    }

}

export { CartPage };
