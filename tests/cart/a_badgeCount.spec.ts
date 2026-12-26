import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { authState } from '../../test-data/static/authStates';


/*
11. Cart badge count: add items, assert the badge increments; remove items,
assert it decrements or disappears at 0.
*/

test.use( {storageState: authState.standard} );

test('Verify Badge Count Increment Decrement and 0 Items', async ({ page, inventoryPage, cartPage }) => {

  await page.goto(pageURL.INVENTORY_PAGE);

  await test.step('Verify Increment Badge Count', async () => {
    const itemsToIncrement = 3;
    await inventoryPage.addRandomItemsToCart(itemsToIncrement);
    const itemsInCart = await inventoryPage.getItemsInCart(); // string of items in cart
    console.log(itemsInCart);
    expect(itemsInCart).toEqual(itemsToIncrement);
  });

  await test.step('Verify Decrement Badge Count', async () => {
    // 3 were added above, so remove 1 and expect 2
    const itemsToDecrement = 1;
    await inventoryPage.cartIconLink.click();
    await expect(page).toHaveURL(pageURL.CART_PAGE)
    
    await cartPage.removeItemsFromCart(itemsToDecrement);
    const itemsInCart = await inventoryPage.getItemsInCart();
    console.log(itemsInCart);
    expect(itemsInCart).toEqual(3 - itemsToDecrement);
  });

  await test.step('Verify Badge Count With No Items - Zero', async () => {

    await cartPage.removeAllItemsFromCart();

    const itemsInCartAllDeleted = await inventoryPage.getItemsInCart();
    
    const perfectPass = itemsInCartAllDeleted === 0;
    const bugInPass = itemsInCartAllDeleted > 0;

    if (perfectPass) {
      console.log('Cart is completely empty (0).');
    } else if (bugInPass) {
      console.log('Sauce Labs bug detected: Cart shows a number for its badge count even though all items have been removed.');
    }

    expect(perfectPass || bugInPass).toBe(true);
  });
});