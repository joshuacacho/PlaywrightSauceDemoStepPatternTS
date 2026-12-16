import type { Page, Locator } from '@playwright/test';


class CheckoutOverviewPage {

    readonly page: Page;
    readonly finishButton: Locator;


    constructor(page: Page) {
        //activates browser for t
        this.page = page;
        this.finishButton = page.getByRole("button", { name: "Finish"});

    }
}

export { CheckoutOverviewPage }