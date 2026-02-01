import { test, expect } from '@playwright/test';

test('Qiitaでplaywrightを検索する', async ({ page }) => {
  await page.goto('https://qiita.com/');
  await page.getByRole('searchbox', { name: 'Search' }).click();
  await page.getByRole('searchbox', { name: 'Search' }).fill('playwright');
  await page.getByRole('searchbox', { name: 'Search' }).press('Enter');

  await expect(page).toHaveURL(/search/);
  await expect(page.getByRole('link', { name: /playwright/i}).first()).toBeVisible();
  await page.screenshot({ path: 'tests/images/search-result.png' });
});