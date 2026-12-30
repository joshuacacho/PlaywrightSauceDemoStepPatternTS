/*
    Because fixtures is built from your page objects, so a page object shouldn't import back from it.

    fixtures/index.ts needs CartPage to create cartPage
    CartPage would then need fixtures to get expect

    Each file is waiting on the other. It happens to work now, but it can break later with a confusing undefined error. And it's the same expect either way, so you gain nothing from the detour.

    The rule to remember:

    Writing a test? Import from fixtures.
    Writing a page object? Import from @playwright/test.
*/

import  { expect, Page, Locator } from '@playwright/test';

class CartPage {

    readonly page: Page;
    readonly cartItemCard: Locator;
    readonly cartIconBadge: Locator;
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
        this.cartIconBadge = page.locator(".shopping_cart_badge");
        this.prodDescription = page.locator(".inventory_item_name");
        this.prodPrice = page.locator(".inventory_item_price");
        this.removeButton = page.getByRole('button', { name: 'Remove'});
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = page.getByRole('button', {name: 'Continue Shopping'});
    
    }

    async removeCartItem(product: {name: string}) : Promise<void> {
        const row = this.cartItemCard.filter({hasText: product.name});
        await row.locator(this.removeButton).click();
    }

    async validateCartItem(product: {name: string; price: string}) : Promise<void> {
        const row = this.cartItemCard.filter({hasText: product.name});

        await expect(row.locator(this.prodDescription)).toHaveText(product.name);
        await expect(row.locator(this.prodPrice)).toHaveText(product.price);
    }

    async removeItemsFromCart(itemsToRemove: number): Promise<void> {

        await expect(this.removeButton.first()).toBeVisible();
    
        for (let i = 0; i < itemsToRemove; i++) {
          const available = await this.removeButton.count();
          if (available === 0) {
            throw new Error(
              `Only ${i} items could be removed; requested ${itemsToRemove}`,
            );
          }
          const randomIndex = Math.floor(Math.random() * available);
          await this.removeButton.nth(randomIndex).click();
        }
      }
    
      async removeAllItemsFromCart(): Promise<void> {
    
        await expect(this.removeButton.first()).toBeVisible();
        let remaining = await this.removeButton.count();
    
        while (remaining > 0) {
          await this.removeButton.first().click();
          remaining--;
          // retrying assertion: waits until the page really shows one fewer item
          await expect(this.removeButton).toHaveCount(remaining);
        }
      }

}

export { CartPage };
