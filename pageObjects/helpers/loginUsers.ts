import type { LoginPage, InvalidLoginField } from '../loginPage';

async function returnLoginErrorMessage(userLoginPage: LoginPage, fieldName?: InvalidLoginField): Promise<string | null> {

  await userLoginPage.goToLoginPage();
  const myError = await userLoginPage.invalidLoginByField(fieldName);

  return myError;
}

async function securityErrorMessageUnathenticatedAccess(userLoginPage: LoginPage): Promise<string | null> {

  const myError = await userLoginPage.loggedOutLogBackInErrorMessage.textContent();
  //console.log(myError). Epic sadface: You can only access '/inventory.html' when you are logged in.

  return myError;
}



//export class to be used globally
export {
  returnLoginErrorMessage,
  securityErrorMessageUnathenticatedAccess
};
