const { test, expect } = require('./fixtures.cjs');
const AxeBuilder = require('@axe-core/playwright').default;

test('user can switch between cozy pastel themes, persists across reload, and passes WCAG AA', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.app-shell')).toBeVisible();

  await page.getByRole('button', { name: 'Chọn giao diện', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Chọn giao diện' });
  await expect(dialog).toBeVisible();

  await dialog.getByRole('button', { name: /Hoa Anh Đào/ }).click();
  expect(await page.evaluate(() => document.documentElement.dataset.cozyTheme)).toBe('sakura');
  await dialog.getByRole('button', { name: 'Xong ✓', exact: true }).click();
  await expect(dialog).not.toBeVisible();

  expect(
    (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations,
  ).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.reload();
  await expect(page.locator('.app-shell')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.dataset.cozyTheme)).toBe('sakura');

  await page.getByRole('button', { name: 'Chọn giao diện', exact: true }).click();
  await dialog.getByRole('button', { name: /Trà Xanh Matcha/ }).click();
  expect(await page.evaluate(() => document.documentElement.dataset.cozyTheme)).toBe('matcha');
  await dialog.getByRole('button', { name: 'Xong ✓', exact: true }).click();

  expect(
    (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations,
  ).toEqual([]);
});
