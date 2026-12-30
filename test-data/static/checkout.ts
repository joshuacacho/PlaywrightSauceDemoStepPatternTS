export const checkoutPageData = {

    // invalud user data
   cp_invalid_user_data: {
        firstName: 'test',
        lastName: 'test',
        postalCode: "921116"
    },

    error_message: {
        firstNameErrorMessage: "Error: First Name is required",
        lastNameErrorMessage: "Error: Last Name is required",
        postalCodeErrorMessage: "Error: Postal Code is required"
    }

};

export const checkoutUserData = {
  firstName: 'test first name',
  lastName: 'test last name',
  postalCode: '92116',
} as const;

export const orderConfirmText = {
    orderConfirmationMessage: 'Thank you for your order!'
}

export const taxRate = {
    standard: .08
}
