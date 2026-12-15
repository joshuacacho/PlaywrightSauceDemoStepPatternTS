import { test, expect } from '../../fixtures';
import { pageURL } from '../../test-data/static/pageURLs';
import fs from 'fs'
import { authState } from '../../test-data/static/authStates';

// read once: hides the scrollbar so both screenshots have the same width
const hideScrollbarCss = fs.readFileSync('screenshot.css', 'utf-8');

test.describe('Visual Regression: Inventory Page', () => {

  // Known visual_user bug, so the "should match" assertion is expected to fail.
    // Reported as passed while the bug exists; flagged when the bug is fixed.
  test.fail(true, 'Known visual_user bug: icons are tilted or misplaced');
  
  test('visual_user inventory layout matches standard_user baseline', async ({ browser, baseURL }) => {
    let standardScreenshot : Buffer = Buffer.alloc(0);
    let visualScreenshot : Buffer = Buffer.alloc(0);

    await test.step('Grab standard user full-screen baseline image', async () => {
      const standardContext = await browser.newContext({ baseURL, storageState: authState.standard });
      const standardPage = await standardContext.newPage();

      await standardPage.goto(pageURL.INVENTORY_PAGE);
      await expect(standardPage.locator('.app_logo')).toBeVisible();
      await standardPage.addStyleTag({ content: hideScrollbarCss });

      standardScreenshot = await standardPage.screenshot({
        path: './screenshots/standardUserInventoryScreenshot.png',
        fullPage: true,
        mask: [standardPage.locator('.inventory_item_price')],
      });

      await standardContext.close();
    });

    await test.step('Grab visual user full-screen image', async () => {
      const visualContext = await browser.newContext({ baseURL, storageState: authState.visual  });
      const visualPage = await visualContext.newPage();

      await visualPage.goto(pageURL.INVENTORY_PAGE);
      await expect(visualPage.locator('.app_logo')).toBeVisible();
      await visualPage.addStyleTag({ content: hideScrollbarCss });

      visualScreenshot = await visualPage.screenshot({
        path: './screenshots/visualUserInventoryScreenshot.png',
        fullPage: true,
        mask: [visualPage.locator('.inventory_item_price')],
      });

      await visualContext.close();
    });

    await test.step('Validate screenshots match', async () => {

      // Buffer.compare returns 0 if identical, non-zero if different (executes in <1ms)
      const isIdentical = Buffer.compare(visualScreenshot, standardScreenshot) === 0;

      // Use .toBe(true) to fail when visual bugs exist, or .toBe(false) to confirm they differ
      expect(isIdentical).toBe(true);
    });
  });

});
