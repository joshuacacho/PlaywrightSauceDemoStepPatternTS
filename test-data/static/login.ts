// testData/static/login.ts

import type { LoginUser } from '../../types/types';

/*
====================================================================================================
SauceDemo Test User Reference — expected behavior per account
(Based on community QA observations, not official Sauce Labs docs — verify manually before relying on it)
====================================================================================================

User                        | Login          | Known behavior / bugs
-----------------------------------------------------------------------------------------------------
standard_user                | Succeeds       | Clean baseline — nothing intentionally broken.
-----------------------------------------------------------------------------------------------------
locked_out_user               | FAILS          | Rejected immediately with error message:
                              |                | "Epic sadface: Sorry, this user has been locked out."
                              |                | Only user where login itself fails.
-----------------------------------------------------------------------------------------------------
problem_user                  | Succeeds       | Several products link to the wrong product pages.
                              |                | Some items can't be removed after adding
                              |                | (backpack, bike light, onesie).
                              |                | Some items can't be added at all
                              |                | (bolt t-shirt, fleece jacket, red t-shirt).
                              |                | Checkout: last name field can't be filled — blocks checkout.
                              |                | Homepage filtering doesn't work.
                              |                | "About" link leads to a 404.
-----------------------------------------------------------------------------------------------------
performance_glitch_user       | Succeeds       | No functional bugs — artificially slow page loads /
                              |                | response times. Good for timing-based assertions.
-----------------------------------------------------------------------------------------------------
error_user                    | Succeeds       | Sorting is broken, shows an error notification.
                              |                | Checkout: last name field can't be entered, but
                              |                | still allows proceeding — transaction ultimately
                              |                | can't be completed.
                              |                | Some items can't be added or removed.
-----------------------------------------------------------------------------------------------------
visual_user                   | Succeeds       | Purely cosmetic — several icons appear tilted or
                              |                | misplaced. No functional breakage.
====================================================================================================
*/

// every account the fixture can log in as; test.use({ userType: '...' }) only accepts these keys
export type UserType =
    | 'standard_user'
    | 'locked_out_user'
    | 'problem_user'
    | 'performance_glitch_user'
    | 'error_user'
    | 'visual_user';

// the seeded accounts, keyed by username so the fixture can do loginData[userType]
const users: Record<UserType, LoginUser> = {
    // the "normal" account — nothing intentionally broken, used as the default user
    standard_user: {
        username: 'standard_user',       // literal login field value
        password: 'secret_sauce',        // shared password across all SauceDemo demo accounts
        expectToSucceed: true,            // login should succeed and reach /inventory.html
    },

    // deliberately blocked account — SauceDemo rejects this login with an error message
    locked_out_user: {
        username: 'locked_out_user',
        password: 'secret_sauce',
        expectToSucceed: false           // login should FAIL — triggers the error-message branch in the helper
    },

    // account known for broken/mismatched UI elements (e.g. product images) after login
    problem_user: {
        username: 'problem_user',
        password: 'secret_sauce',
        expectToSucceed: true            // login itself still succeeds — the bugs are visual, not auth-related
    },

    // account that logs in successfully but with artificially slow page loads
    performance_glitch_user: {
        username: 'performance_glitch_user',
        password: 'secret_sauce',
        expectToSucceed: true
    },

    // account that triggers errors during certain UI interactions post-login
    error_user: {
        username: 'error_user',
        password: 'secret_sauce',
        expectToSucceed: true            // login succeeds — the errors surface later, during interaction
    },

    // account with intentional visual/CSS bugs (e.g. misaligned prices) post-login
    visual_user: {
        username: 'visual_user',
        password: 'secret_sauce',
        expectToSucceed: true
    },
};

// central map of every SauceDemo test account + shared data this suite knows about.
export const loginData = {
    // base URL the login page navigates to
    BASE_URL: "https://www.saucedemo.com/",

    // ...users is the spread operator. It takes every item (or property) from users and places them individually 
    // into the new array or object you're building.
    ...users,

    invalid_user: {
        username: 'test',
        password: 'test',
    },

    mixed_case_sensitive: {
        usernameMixedCase: 'sTaNdaRd_uSeR' //for mixed case sensitivity
    },

    invalid_login_message: {
        missingPassword: "Epic sadface: Password is required",
        missingUsername: "Epic sadface: Username is required",
        missingUsernamePassword: "Epic sadface: Username is required",
        invalidUsernamePassword: "Epic sadface: Username and password do not match any user in this service",
    },

    locked_out_user_message: {
        lockedOutUserErrorMessage: "Epic sadface: Sorry, this user has been locked out."
    },

    security_log_in_after_logout: {
        invalidAccessInventoryPage:  "Epic sadface: You can only access '/inventory.html' when you are logged in.",
        invalidAccessProductPage:  "Epic sadface: You can only access '/inventory-item.html' when you are logged in.",
        invalidAccessCartPage:  "Epic sadface: You can only access '/cart.html' when you are logged in.",
        invalidAccessInitialCheckoutPage:  "Epic sadface: You can only access '/checkout-step-one.html' when you are logged in.",
    }

};
