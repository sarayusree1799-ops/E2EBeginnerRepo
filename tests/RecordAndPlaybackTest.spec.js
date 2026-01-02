import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ccnp-app.knocktest.com/login');
  await page.getByRole('textbox', { name: 'Email / Username' }).click();
  await page.getByRole('textbox', { name: 'Email / Username' }).fill('qa_user');
  await page.getByRole('textbox', { name: 'Email / Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('qa_user123!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'QA USER QA USER' }).click();
  await page.getByRole('button', { name: 'Account' }).click();
  await page.locator('md-pagination-wrapper').getByRole('tab', { name: 'Preferences' }).click();
  await page.getByRole('combobox').nth(2).selectOption('string:2025-12-29T21:30:00-05:00');
  await page.getByText('Select user QA USER Available').click();
  await page.getByRole('link', { name: 'Search' }).click();
});