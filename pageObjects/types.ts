// Shared types for the page objects, helpers and fixtures.

// Shape of one entry in tests/testData/login (e.g. loginData.standard_user)
export interface LoginUser {
  username: string;
  password: string;
  expectToSucceed: boolean;
}
