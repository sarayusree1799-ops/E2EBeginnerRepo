// @ts-check
import { defineConfig, devices } from '@playwright/test';

const config = ({
  //testDir: './tests',
  testMatch: ["tests/E2EForRahulShettySite.spec.js"],
  timeout: 50 * 1000,
  expect: {
    timeout: 40 * 1000,
  },
  //reporter: 'html',
  use: {
    browserName: 'chromium',
    trace: 'on-first-retry',
    headless: false
  }
});

module.exports = config