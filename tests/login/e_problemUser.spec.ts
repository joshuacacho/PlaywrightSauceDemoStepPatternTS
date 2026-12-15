import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import { inventoryImages } from '../../test-data/static/inventoryImages';
import { authState } from '../../test-data/static/authStates';

/*
User         | Login    | Known behavior / bugs
------------------------------------------------------------------
problem_user | Succeeds | Several products link to the wrong product pages.
             |          | Some items can't be removed after adding
             |          | (backpack, bike light, onesie).
             |          | Some items can't be added at all
             |          | (bolt t-shirt, fleece jacket, red t-shirt).
             |          | Checkout: last name field can't be filled.
             |          | Homepage filtering doesn't work.
             |          | "About" link leads to a 404.
*/

/*
8. problem_user: all product images are the same broken image. Assert the
image src values: problem_user shows the dog image, standard_user shows the
real product images.
*/

const validImages = Object.values(inventoryImages.valid_images);

test.describe('problem_user', () => {
  test.use({ storageState: authState.problem });

  test('images should be broken for problem_user', async ({ page, inventoryPage }) => {
    await page.goto(pageURL.INVENTORY_PAGE);
    const myImages = await inventoryPage.getAllImages();

    expect(myImages.some((src) => src?.includes(inventoryImages.invalid_images.DOG_SRC_IMG))).toBe(true);

    for (const valid of validImages) {
      expect(myImages.some((src) => src?.includes(valid)), `unexpected valid image: ${valid}`).toBe(false);
    }
  });
});

test.describe('standard_user', () => {
   test.use({ storageState: authState.standard });

  test('images should be valid for standard_user', async ({ page, inventoryPage }) => {
    await page.goto(pageURL.INVENTORY_PAGE);
    const myImages = await inventoryPage.getAllImages();

    expect(myImages.some((src) => src?.includes(inventoryImages.invalid_images.DOG_SRC_IMG))).toBe(false);

    for (const valid of validImages) {
      expect(myImages.some((src) => src?.includes(valid)), `missing valid image: ${valid}`).toBe(true);
    }
  });
});