import type { CheckOutPage1, CheckoutField } from '../checkOutPage1';

async function checkoutStep1FieldValidation(cartCheckOutPage: CheckOutPage1, fieldToValidate: CheckoutField): Promise<void> {

  await cartCheckOutPage.chekoutStep1FieldValidation(fieldToValidate);
}

async function getErrorMessage(cartCheckOutPage: CheckOutPage1): Promise<string | null> {

    const errorMessageText = await cartCheckOutPage.getErrorMessage();

    return errorMessageText;
}

//export class to be used globally
export {
  checkoutStep1FieldValidation,
  getErrorMessage
};
