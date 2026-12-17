import { expect } from '../fixtures';
import type { Page, Locator } from '@playwright/test';

class CartPage {

    readonly page: Page;
    readonly cartItemCard: Locator;
    readonly prodDescription: Locator;
    readonly prodPrice: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        //activates browser for the entire page
        this.page = page;

        //define items that need to be used to. log in
        
        this.cartItemCard = page.locator(".cart_item");
        this.prodDescription = page.locator(".inventory_item_name");
        this.prodPrice = page.locator(".inventory_item_price");
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });

    
    }

 
    async validateCartItem(product: {name: string; price: string}) {
        const row = this.cartItemCard.filter({hasText: product.name});

        await expect(row.locator(this.prodDescription)).toHaveText(product.name);
        await expect(row.locator(this.prodPrice)).toHaveText(product.price);
    }

}

export { CartPage };
