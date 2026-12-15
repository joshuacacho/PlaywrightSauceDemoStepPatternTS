import { test, expect } from '../../fixtures';
import { loginData } from '../../test-data/static/login';
import { authState } from '../../test-data/static/authStates';

/*
3. Wrong password / wrong username / empty fields: three separate negative cases.
   Does the error message differ per case, or is it generic?
4. Case sensitivity: does Standard_User or STANDARD_USER log in, or strictly fail?
5. Leading/trailing whitespace in username or password: trimmed, or fails login?
*/

// Start logged out: every case begins on the login page
test.use({ storageState:authState.loggedOut });

const messages = loginData.invalid_login_message;

const scenarios = [
  { title: 'Invalid Username Only',                              field: 'name',                            expected: messages.missingPassword },
  { title: 'Invalid Password Only',                              field: 'password',                        expected: messages.missingUsername },
  { title: 'No Username & No Password',                          field: null,                              expected: messages.missingUsernamePassword },
  { title: 'Invalid Username & Password',                        field: 'loginInvalidUser',                expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, UPPER case username',             field: 'validUpperCaseSensitive',         expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, Mixed case username',             field: 'validMixedCaseSensitive',         expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, Leading space username',          field: 'validLeadingSpace',               expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, Trailing space username',         field: 'validTrailingSpace',              expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, Leading and Trailing username',   field: 'validLeadingTrailingSpaces',      expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, Leading space password',          field: 'validLeadingSpacesPassword',      expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, Trailing space password',         field: 'validTrailingSpacesPassword',     expected: messages.invalidUsernamePassword },
  { title: 'Valid credentials, Leading and Trailing password',   field: 'validLeadTrailingSpacesPassword', expected: messages.invalidUsernamePassword },
] as const;

test.describe('Verify Error Message for Invalid Login Scenarios', () => {
  for (const scenario of scenarios) {
    test(scenario.title, async ({ loginPage }) => {
      const myError = await loginPage.getLoginErrorMessage(scenario.field);
      expect(myError).toBe(scenario.expected);
    });
  }
});