//Login Page Objects for /inventory.html page

import { expect, type Page, type Locator } from "@playwright/test";
import { pageURL } from '../test-data/static/pageURLs'

class InventoryPage {
  readonly page: Page;
  readonly applogo: Locator;
  readonly cartIconBadge: Locator;
  readonly cartIconLink: Locator;
  readonly hamburgerMenu: Locator;
  readonly hamburgerMenuLogout: Locator;
  readonly inventoryItemName: Locator;
  readonly inventoryItemImages: Locator;
  readonly inventoryItemText: Locator;
  readonly productSortItems: Locator;
  readonly addItemsToCartButtons: Locator;
  readonly removeItemsFromCartButtons: Locator;
  readonly inventoryItemPrices: Locator;
  readonly inventoryItemCard: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    //activates browser for the entire page
    this.page = page;

    //define items that need to be used to. log in
    this.applogo = page.locator(".app_logo");
    this.cartIconBadge = page.locator(".shopping_cart_badge");
    this.cartIconLink = page.locator(".shopping_cart_link");
    this.hamburgerMenu = page.getByRole("button", { name: "Open Menu" });
    // Matches "LOGOUT", "Logout", or "logout" page.getByRole('link', { name: /logout/i });
    this.hamburgerMenuLogout = page.locator('[data-test="logout-sidebar-link"]',);
    this.inventoryItemName = page.getByTestId("inventory-item-name");
    this.inventoryItemImages = page.locator(".inventory_item a img[src^='/assets']",);
    this.inventoryItemText = page.locator(".inventory_item_name");
    this.productSortItems = page.locator(".product_sort_container");
    this.addItemsToCartButtons = page.locator("button[id^='add-to-cart']");
    this.removeItemsFromCartButtons = page.locator("button[id^='remove-']");
    this.inventoryItemPrices = page.locator(".inventory_item_price");
    this.inventoryItemCard = page.locator(".inventory_item");
    this.addToCartButton = page.getByRole('button', { name : 'Add to Cart'});

  }

  async logOutUser(): Promise<void> {
    await this.hamburgerMenu.click();
    await this.hamburgerMenuLogout.click();
  }

  async selectProductName(item: string): Promise<void> {
    await this.inventoryItemName.getByText(item, {exact : true}).click();
  }

  async getAllImages(): Promise<(string | null)[]> {
    // wait until at least one image is on the page, since the read below doesn't wait
    await expect(this.inventoryItemImages.first()).toBeVisible();

    return this.inventoryItemImages.evaluateAll((imgs) =>
      imgs.map((img) => img.getAttribute("src")),
    );
  }

  async getSortedItemList(): Promise<string[]> {
    // allTextContents() doesn't wait, so make sure the list has rendered first
    await expect(this.inventoryItemText.first()).toBeVisible();

    return this.inventoryItemText.allTextContents();
  }

  async sortList(selection: string): Promise<void> {
    await this.productSortItems.selectOption(selection);
  }

  async addItemsToCartByName(itemsToAdd: string[]): Promise<number> {

    await expect(this.inventoryItemText.first()).toBeVisible();

    for (const item of itemsToAdd) {
        const productCard = this.inventoryItemCard.filter({has: this.page.getByText(item, { exact: true }),});
        const addButton = productCard.locator(this.addToCartButton);

        // check the button associated with the items to click is visible and click it, otherwise throw error
        await expect(addButton, `No "Add to cart" button found for "${item}"`).toBeVisible();
        await addButton.click();
    }

    return itemsToAdd.length;

  }

  async addRandomItemsToCart(itemsToAdd: number): Promise<void> {
    for (let i = 0; i < itemsToAdd; i++) {
      const available = await this.addItemsToCartButtons.count();
      if (available === 0) {
        throw new Error(
          `Only ${i} items could be added; requested ${itemsToAdd}`,
        );
      }
      const randomIndex = Math.floor(Math.random() * available);
      await this.addItemsToCartButtons.nth(randomIndex).click();
    }
  }

  async removeItemsFromCart(itemsToRemove: number): Promise<void> {
    await this.cartIconLink.click();
    await expect(this.page).toHaveURL(pageURL.CART_PAGE);
    await expect(this.removeItemsFromCartButtons.first()).toBeVisible();

    for (let i = 0; i < itemsToRemove; i++) {
      const available = await this.removeItemsFromCartButtons.count();
      if (available === 0) {
        throw new Error(
          `Only ${i} items could be removed; requested ${itemsToRemove}`,
        );
      }
      const randomIndex = Math.floor(Math.random() * available);
      await this.removeItemsFromCartButtons.nth(randomIndex).click();
    }
  }

  async removeAllItemsFromCart(): Promise<void> {
    await this.cartIconLink.click();
    await expect(this.page).toHaveURL(pageURL.CART_PAGE);

    let remaining = await this.removeItemsFromCartButtons.count();

    while (remaining > 0) {
      await this.removeItemsFromCartButtons.first().click();
      remaining--;
      // retrying assertion: waits until the page really shows one fewer item
      await expect(this.removeItemsFromCartButtons).toHaveCount(remaining);
    }
  }

  async getItemsInCart(): Promise<string | null> {
    return this.cartIconLink.textContent();
  }
}

export { InventoryPage };
