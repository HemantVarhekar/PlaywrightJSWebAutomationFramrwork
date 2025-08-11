// @ts-check
//import { defineConfig, devices } from '@playwright/test';

const {devices} = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const Config = ({
  testDir: './tests',
   retries: 1, // Retry failed tests up to 2 times
  workers: 5, // Run tests in parallel with 5 workers
  /* Maximum time one test can run for. overall test timeout */
  timeout: 30 * 1000,
  expect: {
    /**
     * Maximum time expect() should wait before throwing an error for all the assertions.
     * Defaults to 5 seconds.
     */
    timeout: 5 * 1000, // 50 seconds
  },

  reporter: 'html', // Use HTML reporter for better visualization

  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://127.0.0.1:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    browserName: 'chromium', // Use Chromium browser for testing other browsers like Firefox or WebKit
    headless: false, // Set to true to run tests in headless mode
    trace: 'on',
    screenshot:'on', // Take screenshots values 'off', "on", "only-on-failure","on-first-retry"
  },

 
});

module.exports = Config;

