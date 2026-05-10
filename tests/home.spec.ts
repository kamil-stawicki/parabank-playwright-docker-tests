import { test, expect } from '@playwright/test';

test('should open ParaBank home page', async ({ page }) => {
  await page.goto('/parabank/index.htm');

  await expect(page).toHaveTitle(/ParaBank/);
  await expect(page.locator('#leftPanel')).toContainText('Customer Login');
});