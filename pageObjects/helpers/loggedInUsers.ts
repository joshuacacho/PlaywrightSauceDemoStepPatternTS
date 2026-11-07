import type { LoggedInPage } from '../loggedInPage';

async function logOutCurrentUser(userLoggedInPage: LoggedInPage): Promise<void> {
  await userLoggedInPage.logOutUser();
}

async function getAllImagesInventoryPage(userLoggedInPage: LoggedInPage): Promise<(string | null)[]> {

  const myImages = await userLoggedInPage.getAllImages();
  return myImages;
}

async function getSortedItemListInventoryPage(userLoggedInPage: LoggedInPage): Promise<(string | null)[]> {

  const myInventoryText = await userLoggedInPage.getSortedItemList();
  return myInventoryText;
}

async function selectSortListItem(userLoggedInPage: LoggedInPage, selection: string): Promise<void> {

  await userLoggedInPage.sortList(selection);

}

async function addRandomItemstoCartXTimes(userLoggedInPage: LoggedInPage, randomCountItems: number): Promise<void> {

  await userLoggedInPage.addRandomItemsToCart(randomCountItems);

}

async function removeItemsFromCartXTimes(userLoggedInPage: LoggedInPage, randomCountItems: number): Promise<void> {

  await userLoggedInPage.removeItemsFromCart(randomCountItems);

}

async function removeAllItemsFromCart(userLoggedInPage: LoggedInPage): Promise<void> {

  await userLoggedInPage.removeAllItemsFromCart();
}

async function returnItemsInCart(userLoggedInPage: LoggedInPage): Promise<string | null> {

  const cartCount = await userLoggedInPage.getItemsInCart();

  return cartCount;
}

//export class to be used globally
export {
  logOutCurrentUser,
  getAllImagesInventoryPage,
  selectSortListItem,
  getSortedItemListInventoryPage,
  addRandomItemstoCartXTimes,
  returnItemsInCart,
  removeItemsFromCartXTimes,
  removeAllItemsFromCart
};
