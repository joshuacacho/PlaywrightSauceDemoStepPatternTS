//either add these for Page Object Manager OR they will automatically be added
//when you decalre the Page Objects themselves within the constructor below

import type { Page } from '@playwright/test';
import { LoginPage } from "./loginPage";
import { LoggedInPage } from "./loggedInPage";

class PageObjectManager {
  readonly page: Page;
  readonly loginPage: LoginPage;
  readonly loggedInPage: LoggedInPage;

  //declare PageObjects here that we will use
  constructor(page: Page) {
    //to make the page to be used everywhere
    this.page = page;

    //Declaring Page Objects
    this.loginPage = new LoginPage(this.page);
    this.loggedInPage = new LoggedInPage(this.page);
  }

  //creating custom methods to get the different pages
  getLoginPage(): LoginPage {
    return this.loginPage;
  }

  getLoggedInPage(): LoggedInPage {
    return this.loggedInPage;
  }
}
//export class to be used globally
export { PageObjectManager };
