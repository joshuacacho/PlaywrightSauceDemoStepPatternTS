import { test, expect } from '../../fixtures';
import { loginData } from '../../test-data/static/login';

/*
User            | Login | Known behavior / bugs
------------------------------------------------------------------
locked_out_user | FAILS | Rejected immediately with error message:
                |       | "Epic sadface: Sorry, this user has been locked out."
                |       | Only user where login itself fails.
*/

// Start logged out: this test performs the (failing) login itself
test.use({ storageState: { cookies: [], origins: [] } });

test('Verify locked_out_user Remains on Log in Page', async ({ page, loginPage }) => {

  await test.step('Locked out user fails to log in', async () => {
    await loginPage.goToLoginPage();
    await loginPage.login(
      loginData.locked_out_user.username,
      loginData.locked_out_user.password
    );
  })

  await test.step("Validate locked out user error message", async () => {
    const errorMessage = await loginPage.getLoginErrorMessage();
    console.log(errorMessage);
    expect(loginData.locked_out_user_message.lockedOutUserErrorMessage).toEqual(errorMessage);
  })
})