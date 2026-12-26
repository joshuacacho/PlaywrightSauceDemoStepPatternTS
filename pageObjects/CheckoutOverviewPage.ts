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


class CheckoutOverviewPage {

    readonly page: Page;
    readonly finishButton: Locator;
    readonly cartItemCard: Locator;
    readonly prodDescription: Locator;
    readonly prodPrice: Locator;
    readonly itemTotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;


    constructor(page: Page) {
        //activates browser for t
        this.page = page;
        this.finishButton = page.getByRole("button", { name: "Finish"});
        this.cartItemCard = page.locator(".cart_item_label");
        this.prodDescription = page.locator(".inventory_item_name");
        this.prodPrice = page.locator(".inventory_item_price");
        this.itemTotal = page.locator(".summary_subtotal_label");
        this.tax = page.locator(".summary_tax_label");
        this.total = page.locator(".summary_total_label");
    }

    async validateCheckOutItem(product: {name: string; price: string}) {
        const row = this.cartItemCard.filter( {hasText: product.name});

        await expect(row.locator(this.prodDescription)).toHaveText(product.name);
        await expect(row.locator(this.prodPrice)).toHaveText(product.price);
    }

    async calculateCheckoutItemsTotal(): Promise<number> {
       const itemCheckoutPrices = await this.cartItemCard.locator(this.prodPrice).allInnerTexts();
       const finalPrices = itemCheckoutPrices.map((price) => Number(price.replace('$',''))); // remove dollar sign
       //console.log(finalPrices);

       let total = 0;
       for(let i=0; i<finalPrices.length;i++) {
            total = total + finalPrices[i];
       }

       //console.log(total);
       return total;
    }

     
}

export { CheckoutOverviewPage }