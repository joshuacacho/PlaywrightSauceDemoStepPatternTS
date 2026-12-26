/*
    Because fixtures is built from your page objects, so a page object shouldn't import back from it.

    fixtures/index.ts needs CartPage to create cartPage
    CartPage would then need fixtures to get expect

    Each file is waiting on the other. It happens to work now, but it can break later with a confusing undefined error. And it's the same expect either way, so you gain nothing from the detour.

    The rule to remember:

    Writing a test? Import from fixtures.
    Writing a page object? Import from @playwright/test.
*/


import { expect, type Page, type Locator } from "@playwright/test";


class InventoryPage {
  readonly page: Page;
  readonly applogo: Locator;
  readonly cartIconBadge: Locator;
  readonly cartIconLink: Locator;
  readonly hamburgerMenu: Locator;
  readonly inventoryItemName: Locator;
  readonly inventoryItemImages: Locator;
  readonly inventoryItemText: Locator;
  readonly productSortItems: Locator;
  readonly inventoryItemPrices: Locator;
  readonly inventoryItemCard: Locator;
  readonly addToCartButton: Locator;
  readonly buttonsInventory: Locator;

  constructor(page: Page) {
    //activates browser for the entire page
    this.page = page;

    //define items that need to be used to. log in
    this.applogo = page.locator(".app_logo");
    this.cartIconBadge = page.locator(".shopping_cart_badge");
    this.cartIconLink = page.locator(".shopping_cart_link");
    this.hamburgerMenu = page.getByRole("button", { name: "Open Menu" });
    /*
      oh gotcha so if tag name is button its a button OR if it has another other tag element like a but contains a role=button then also treat it as a button?
    */
    this.inventoryItemName = page.getByTestId("inventory-item-name");
    this.inventoryItemImages = page.locator(".inventory_item a img[src^='/assets']",);
    this.inventoryItemText = page.locator(".inventory_item_name");
    this.productSortItems = page.locator(".product_sort_container");
    this.inventoryItemPrices = page.locator(".inventory_item_price");
    this.inventoryItemCard = page.locator(".inventory_item");
    this.addToCartButton = page.getByRole('button', { name : 'Add to Cart'});
    this.buttonsInventory = page.locator(".btn_inventory"); //returns all buttons within each item card on page

  }

  async logOutUser(): Promise<void> {
    await this.selectHamburgerMenuItem("Logout");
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

    await expect(this.addToCartButton.first()).toBeVisible();

    for (let i = 0; i < itemsToAdd; i++) {
      const available = await this.addToCartButton.count();
      if (available === 0) {
        throw new Error(
          `Only ${i} items could be added; requested ${itemsToAdd}`,
        );
      }
      const randomIndex = Math.floor(Math.random() * available);
      await this.addToCartButton.nth(randomIndex).click();
    }
  }


  async getItemsInCart(): Promise<number> {
    const cartCount = await this.cartIconLink.innerText();

    if (cartCount.trim() === '') {
      return 0;
    } else {
      return Number(cartCount);
    }
  
  }


  async selectHamburgerMenuItem(menuItem: string): Promise<void> {
    await this.hamburgerMenu.click();
    await this.page.getByRole('button', { name: menuItem}).click();
  }

}

export { InventoryPage };
