//Login Page Objects for /inventory.html page

import { expect, type Page, type Locator } from '@playwright/test';
import { toMessage } from '../utils/errorUtils';


class InventoryPage {

    readonly page: Page;
    readonly applogo: Locator;
    readonly cartIconLink: Locator;
    readonly hamburgerMenu: Locator;
    readonly hamburgerMenuLogout: Locator;
    readonly inventoryItemImages: Locator;
    readonly inventoryItemText: Locator;
    readonly productSortItems: Locator;
    readonly addItemsToCartButtons: Locator;
    readonly removeItemsFromCartButtons: Locator;

    constructor(page: Page) {
        //activates browser for the entire page
        this.page = page;

        //define items that need to be used to. log in
        this.applogo = page.locator(".app_logo");
        this.cartIconLink = page.locator('.shopping_cart_link');
        this.hamburgerMenu = page.getByRole('button', { name: 'Open Menu' });
        // Matches "LOGOUT", "Logout", or "logout" page.getByRole('link', { name: /logout/i });
        this.hamburgerMenuLogout =  page.locator('[data-test="logout-sidebar-link"]');
        this.inventoryItemImages = page.locator(".inventory_item a img[src^='/assets']");
        this.inventoryItemText = page.locator(".inventory_item_name");
        this.productSortItems = page.locator(".product_sort_container");
        this.addItemsToCartButtons = page.locator("button[id^='add-to-cart']");
        this.removeItemsFromCartButtons = page.locator("button[id^='remove-']");

    }

    async logOutUser(): Promise<void> {
        try {
            await this.hamburgerMenu.click();
            await this.hamburgerMenuLogout.click()

        } catch (error) {
            const message = `logOutUser failed: could not log out user. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }


    async getAllImages(): Promise<(string | null)[]> {

        try {
            const imageInventory: (string | null)[] = [];
             // dont use length because its length hasnt been defined yet
            const imageCount = await this.inventoryItemImages.count();

            for (let i=0; i<imageCount; i++) {
                const imageItem = await this.inventoryItemImages.nth(i).getAttribute('src');
                imageInventory.push(imageItem);
            }

        return imageInventory;

        } catch (error) {
            const message = `getAllImages failed: could not get all images. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }

    }

    async getSortedItemList(): Promise<(string | null)[]> {

        try {
            const itemInventory: (string | null)[] = [];
             // dont use length because its length hasnt been defined yet
            const itemCount = await this.inventoryItemText.count();

            for (let i=0; i<itemCount; i++) {
                const itemText = await this.inventoryItemText.nth(i).textContent();
                itemInventory.push(itemText);
            }

        return itemInventory;

        } catch (error) {
            const message = `getSortedItemList failed: could not get sorted item list. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }


    async sortList(selection: string): Promise<void> {

        try {

           await this.productSortItems.selectOption(selection);

        } catch (error) {
           const message = `sortList failed: could not sort item list. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }


    }

    async addRandomItemsToCart(itemsToAdd: number): Promise<void> {

        try {

            for (let i =0; i< itemsToAdd; i++) {
                const addItemToCartCount = await this.addItemsToCartButtons.count();
                const randomIndex = Math.floor(Math.random() * addItemToCartCount);
                await this.addItemsToCartButtons.nth(randomIndex).click();
            }

        } catch (error) {
            const message = `addRandomItemsToCart failed: could not add random item to cart. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }

    async removeItemsFromCart(itemsToRemove: number): Promise<void> {

        try {

            await this.cartIconLink.click();

             for (let i =0; i< itemsToRemove; i++) {
                const removeItemsFromCartCount = await this.removeItemsFromCartButtons.count();
                const randomIndex = Math.floor(Math.random() * removeItemsFromCartCount);
                await this.removeItemsFromCartButtons.nth(randomIndex).click();
            }

        } catch (error) {

            const message = `removeItemsFromCart failed: could not remove item from cart. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }

    async removeAllItemsFromCart(): Promise<void> {

        try {

            await this.cartIconLink.click();
            let currentCount = await this.removeItemsFromCartButtons.count()


            while (currentCount > 0) {
                const remainingItemsInCart = await this.removeItemsFromCartButtons.count();

                const itemToDelete = this.removeItemsFromCartButtons.first() // always remove the first item
                //const itemId = await itemToDelete.getAttribute('id');

                // capture WHICH item this actually is before clicking, in case the
                // index shifts out from under us between selection and click
                //console.log(`[about to click] id=${itemId}`);

                await itemToDelete.click();
                //console.log(`[clicked] id=${itemId}, waiting for count to reach ${remainingItemsInCart - 1}`);


                // quoted attribute selector treats itemId as a literal string value,
                // so special characters like . ( ) don't need escaping the way they
                // do in a bare #id selector — and this works in Node, unlike CSS.escape()
                //await this.page.locator(`[id="${itemId}"]`).waitFor({ state: 'detached' });

                await expect(this.removeItemsFromCartButtons).toHaveCount(remainingItemsInCart - 1);
                //console.log(`[count confirmed] now at ${remainingItemsInCart - 1}`);

                // check badge state immediately after each individual removal,
                // not just at the end — to see if lag happens throughout or only at the end
                    // const listCountNow = await this.removeItemsFromCartButtons.count();
                    // const badgeTextNow = await this.cartIconLink.textContent().catch(() => '(not found)');
                    // console.log(`[post-removal check] expected remaining=${remainingItemsInCart - 1}, list count=${listCountNow}, badge text="${badgeTextNow}"`);

                currentCount = await this.removeItemsFromCartButtons.count()

            }

        } catch (error) {

            const message = `removeAllItemsFromCart failed: could not remove all items from cart. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }


    async getItemsInCart(): Promise<string | null> {

        try {

            const cartCount = await this.cartIconLink.textContent();

            return cartCount;

        } catch (error) {
           const message = `getItemsInCart failed: could not get cart count. ${toMessage(error)}`;
            console.error(message);
            throw new Error(message, { cause: error });
        }
    }

}

export { InventoryPage };
