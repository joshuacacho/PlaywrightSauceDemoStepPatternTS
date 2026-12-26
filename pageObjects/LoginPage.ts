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
import { loginData } from "../test-data/static/login";
import { performance } from "node:perf_hooks";
import { pageURL } from "../test-data/static/pageURLs";
import type { LoginUser } from "../types/types";

// loginData is indexed by username key (e.g. "standard_user") in performanceLogIn
const users = loginData as unknown as Record<string, LoginUser>;

// every scenario invalidLoginByField knows how to set up (null/undefined = both fields empty)
export type InvalidLoginField =
  | "name"
  | "password"
  | "loginInvalidUser"
  | "validUpperCaseSensitive"
  | "validMixedCaseSensitive"
  | "validLeadingSpace"
  | "validTrailingSpace"
  | "validLeadingTrailingSpaces"
  | "validLeadingSpacesPassword"
  | "validTrailingSpacesPassword"
  | "validLeadTrailingSpacesPassword"
  | null;

class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly loggedOutLogBackInErrorMessage: Locator;
  readonly lockedOutUserError: Locator;
  readonly multiUserError: Locator;

  constructor(page: Page) {
    //activates browser for the entire page
    this.page = page;

    //define items that need to be used to. log in
    this.username = page.getByRole("textbox", { name: "Username" });
    this.password = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.loggedOutLogBackInErrorMessage = page.locator("h3[data-test='error']");
    this.lockedOutUserError = page.locator("h3[data-test='error']");
    this.multiUserError = page.locator("h3[data-test='error']");
  }

  //method to go to log in page
  async goToLoginPage(): Promise<void> {
    await this.page.goto('/'); // navigate to sites home page
  }

//method to log in using user

async login(username: string, password: string): Promise<void> {
  await this.username.fill(username);
  await this.password.fill(password);
  await this.loginButton.click();
}

  //method to test performance
  async performanceLogIn(username: string): Promise<number> {
    const user = users[username];

    const start = performance.now();
    await this.login(user.username, user.password);
    await expect(this.page).toHaveURL(pageURL.INVENTORY_PAGE);
    const duration = (performance.now() - start) / 1000; // seconds

    console.log(`${user.username} ${duration}`);
    return duration;
  }

  //method to test failed logins
  async invalidLoginByField(fieldName?: InvalidLoginField): Promise<string | null> {
  const std = loginData.standard_user;
  const bad = loginData.invalid_user;

  // each scenario = [username to type, password to type]; undefined means "leave empty"
  const scenarios: Record<NonNullable<InvalidLoginField>, [string?, string?]> = {
    name:                            [bad.username, undefined],
    password:                        [undefined, bad.password],
    loginInvalidUser:                [bad.username, bad.password],
    validUpperCaseSensitive:         [std.username.toUpperCase(), std.password],
    validMixedCaseSensitive:         [loginData.mixed_case_sensitive.usernameMixedCase, std.password],
    validLeadingSpace:               [` ${std.username}`, std.password],
    validTrailingSpace:              [`${std.username} `, std.password],
    validLeadingTrailingSpaces:      [` ${std.username} `, std.password],
    validLeadingSpacesPassword:      [std.username, ` ${std.password}`],
    validTrailingSpacesPassword:     [std.username, `${std.password} `],
    validLeadTrailingSpacesPassword: [std.username, ` ${std.password} `],
  };

  // null/undefined fieldName = leave both fields empty
  const [user, pass] = fieldName ? scenarios[fieldName] : [undefined, undefined];

  if (user !== undefined) await this.username.fill(user);
  if (pass !== undefined) await this.password.fill(pass);

  await this.loginButton.click();

  // wait until the error banner actually has content, then read it
  await expect(this.multiUserError).not.toBeEmpty();
  return this.multiUserError.textContent();
}

  async getLoginErrorMessage(fieldName?: InvalidLoginField): Promise<string | null> {
    await this.goToLoginPage();
    return this.invalidLoginByField(fieldName);
  }

  async getUnauthenticatedAccessError(): Promise<string | null> {
    return this.loggedOutLogBackInErrorMessage.textContent();
  }
}

export { LoginPage };
