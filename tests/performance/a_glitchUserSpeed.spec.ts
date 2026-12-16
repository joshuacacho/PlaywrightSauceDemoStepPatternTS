import { test, expect } from '../../fixtures';
import { authState } from '../../test-data/static/authStates';

/*
User                    | Login    | Known behavior / bugs
------------------------------------------------------------------
performance_glitch_user | Succeeds | No functional bugs, artificially slow page loads /
                        |          | response times. Good for timing-based assertions.
*/

/*
9. performance_glitch_user: intentionally slow page loads. Assert reasonable
load-time behavior, contrasted against standard_user's speed.
*/

// Start logged out: this test performs the logins itself
test.use({ storageState: authState.loggedOut });

test('Verify performance_glitch_user Slow Page Loads against a Standard User Delta Login Time', async ({ loginPage }) => {

  let standardUserDuration = 0;
  let performanceUserDuration = 0;

  await test.step('Standard User Log In Time (username, password, click Login)', async () => {
    await loginPage.goToLoginPage();
    standardUserDuration = await loginPage.performanceLogIn('standard_user');
  });

  await test.step('Performance User Log In Time (username, password, click Login)', async () => {
    await loginPage.goToLoginPage();
    performanceUserDuration = await loginPage.performanceLogIn('performance_glitch_user');
  });

  await test.step('Performance Glitch User is much slower than Standard User', async () => {
    // seen manually: the glitch user takes about 3 seconds
    expect(performanceUserDuration).toBeGreaterThan(standardUserDuration * 5);
  });
});