import { expect, test } from '@playwright/test';

test('a new reader can follow the tutorial from the homepage to the API reference', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Follow the orders tutorial' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Normalize orders from three sources' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Verify the normalized orders' })).toBeVisible();

  await page.getByRole('main').getByRole('link', { name: 'API v3 reference', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'API v3' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Status codes' })).toBeVisible();
});

test('every sidebar document resolves under the published base path', async ({ page, request }) => {
  await page.goto('./docs/intro');
  const sidebar = page.locator('.theme-doc-sidebar-container');
  await expect(sidebar).toBeVisible();
  const collapsed = sidebar.getByRole('button', { expanded: false });
  for (let opened = 0; opened < 20 && await collapsed.count() > 0; opened++) {
    await collapsed.first().click();
  }
  await expect(collapsed).toHaveCount(0);

  const base = new URL('../', page.url());
  const urls = await sidebar.locator('a[href]').evaluateAll(links =>
    [...new Set(links.map(link => (link as HTMLAnchorElement).href).filter(url => !url.includes('#')))],
  );

  expect(urls.length).toBeGreaterThan(60);
  for (const url of urls) {
    expect(url).toContain(new URL('docs/', base).href);
    const response = await request.get(url);
    expect(response.ok(), url).toBeTruthy();
    expect(await response.text(), url).toContain('theme-doc-markdown');
  }
});

test('the homepage and mobile sidebar fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.getByRole('link', { name: 'Follow the orders tutorial' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.getByRole('link', { name: 'Follow the orders tutorial' }).click();
  await page.getByRole('button', { name: 'Toggle navigation bar' }).click();
  await expect(page.getByRole('button', { name: 'Back to main menu' })).toBeVisible();
});

test('search opens the troubleshooting guide from the generated index', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /Search/ }).click();
  await page.getByPlaceholder('Search...').fill('Troubleshoot an integration');
  await page.getByRole('option').filter({ hasText: 'Troubleshoot an integration' }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Troubleshoot an integration' })).toBeVisible();
});
