import { test as base } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';
import { InventoryPage } from '../pageObjects/InventoryPage';
import { ProductDetailsPage } from '../pageObjects/ProductDetailsPage';
import { CartPage } from '../pageObjects/CartPage';
import { CheckOutPage } from '../pageObjects/CheckoutPage';
import { CheckoutOverviewPage } from '../pageObjects/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pageObjects/CheckoutCompletePage';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  producetDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckOutPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

export const test = base.extend<Fixtures>({
  loginPage:     async ({ page }, use) => { await use(new LoginPage(page)); },
  inventoryPage: async ({ page }, use) => { await use(new InventoryPage(page)); },
  producetDetailsPage: async ({ page }, use) => { await use(new ProductDetailsPage(page)); },
  cartPage:      async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage:  async ({ page }, use) => { await use(new CheckOutPage(page)); },
  checkoutOverviewPage:  async ({ page }, use) => { await use(new CheckoutOverviewPage(page)); },
  checkoutCompletePage:  async ({ page }, use) => { await use(new CheckoutCompletePage(page)); },
});

export { expect } from '@playwright/test';