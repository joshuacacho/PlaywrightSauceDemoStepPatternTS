import { test, expect } from "../../fixtures";
import { loginData } from "../../test-data/static/login";
import { authState } from "../../test-data/static/authStates";

/*
User            | Login | Known behavior / bugs
------------------------------------------------------------------
locked_out_user | FAILS | Rejected immediately with error message:
                |       | "Epic sadface: Sorry, this user has been locked out."
                |       | Only user where login itself fails.
*/

// Start logged out: this test performs the (failing) login itself
test.use({ storageState: authState.loggedOut });

test("Verify locked_out_user Remains on Log in Page", async ({
  page,
  loginPage,
}) => {
  await test.step("Locked out user fails to log in", async () => {
    await loginPage.goToLoginPage();
    await loginPage.login(
      loginData.locked_out_user.username,
      loginData.locked_out_user.password,
    );
  });

  await test.step("Validate locked out user error message", async () => {
    await expect(loginPage.lockedOutUserError).toHaveText(
      loginData.locked_out_user_message.lockedOutUserErrorMessage,
    );
    await expect(page).toHaveURL("/");
  });
});
