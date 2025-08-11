// @ts-check
//import { defineConfig, devices } from '@playwright/test';

const {devices, _android} = require('@playwright/test');
const { permission } = require('process');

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

  projects: [

    {
      name: 'safari',


      use: {
        /* Base URL to use in actions like `await page.goto('/')`. */
        // baseURL: 'http://127.0.0.1:3000',

        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        browserName: 'webkit', // Use Chromium browser for testing other browsers like Firefox or WebKit
        headless: true, // Set to true to run tests in headless mode
        trace: 'on',
        screenshot: 'on', // Take screenshots values 'off', "on", "only-on-failure","on-first-retry"
      }

    },
    {
      name: 'chrome',


      use: {
        /* Base URL to use in actions like `await page.goto('/')`. */
        // baseURL: 'http://127.0.0.1:3000',

        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        browserName: 'chromium', // Use Chromium browser for testing other browsers like Firefox or WebKit
        video:'retain-on-failure',
        headless: false, // Set to true to run tests in headless mode
        trace: 'retain-on-failure',
        screenshot: 'on', // Take screenshots values 'off', "on", "only-on-failure","on-first-retry"
       // viewport: {width:340,height:540},
     //  ...devices['iPhone 15 Pro Max'],
       ignoreHttpsErrors: true,
       permissions: ['geolocation'],
       
      }
    },

    {
      name: 'firefox',


      use: {
        /* Base URL to use in actions like `await page.goto('/')`. */
        // baseURL: 'http://127.0.0.1:3000',

        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        browserName: 'firefox', // Use Chromium browser for testing other browsers like Firefox or WebKit
        headless: true, // Set to true to run tests in headless mode
        trace: 'on',
        screenshot: 'on', // Take screenshots values 'off', "on", "only-on-failure","on-first-retry"
      }

    }


  ]

 
 
});

module.exports = Config;

