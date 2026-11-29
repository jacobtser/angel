import { test, expect } from '@playwright/test';

test('home loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toContainText(/Auntie Angel|Today|Subjects/i);
});

test('search page loads', async ({ page }) => {
  await page.goto('/search/?q=orals');
  await expect(page.locator('body')).toContainText(/Search|Oral/i);
});

test('orals page loads', async ({ page }) => {
  await page.goto('/orals/');
  await expect(page.locator('body')).toContainText(/Oral English|WASSCE Oral English exam videos/i);
});
