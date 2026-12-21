import { defineConfig, devices } from '@playwright/test';
import { authState } from './test-data/static/authStates';


/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });
import dotenv from 'dotenv';
import path from 'path';
import { getEnvironment } from './config/environments';

const envName = process.env.TEST_EXECUTION_ENVIRONMENT || 'qa';
dotenv.config({ 
  path: path.resolve(__dirname, `.env.${envName}`) ,
  quiet: true // is an option for dotenv.config(...) that silences dotenv's startup log message. ◇ injected env (0) from .env.qa
});

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    baseURL: getEnvironment().baseURL,
    viewport : { width: 1280, height: 720},

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    //setting headless to false to see the browser action
    headless: false,
    testIdAttribute: "data-test", // for product inventory details
  },

  // for expect assertion we can do things to ensure our pages match when doing full screenshot
  expect: {
    toHaveScreenshot: {
      stylePath: './screenshot.css',   // hides the scrollbar
      animations: 'disabled',          // already the default, but explicit
      maxDiffPixelRatio: 0.01,         // small tolerance for anti-aliasing
    },
  },

  /* Configure projects for major browsers */
  projects: [
    {
    name: 'setup',
    testDir: './fixtures',
    testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: authState.standard },
      dependencies: ['setup'],
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
