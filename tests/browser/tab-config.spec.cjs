const { test, expect } = require('./fixtures.cjs');
const { createClient } = require('@libsql/client');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

test('sidebar/menu tabs toggle dynamically from DB tab-config', async ({ page }) => {
  const db = createClient({
    url: pathToFileURL(resolve('.migration-artifacts/browser-test.db')).href,
  });
  const row = await db.execute({
    sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
    args: ['tab-config'],
  });
  const original = String(row.rows[0].payload_json);

  try {
    await page.goto('/');
    await expect(page.locator('.app-shell')).toBeVisible();

    const menu = page.getByRole('button', { name: 'Đổi công cụ học' });
    const navScope = (await menu.isVisible())
      ? async () => {
          await menu.click();
          return page.getByRole('dialog');
        }
      : async () => page.locator('.sidebar');

    let scope = await navScope();
    await expect(scope.getByRole('button', { name: /Typing Review/ })).toBeVisible();
    await expect(scope.getByRole('button', { name: /Multiple Choice/ })).toBeVisible();
    await expect(scope.getByRole('link', { name: /EVIU/ })).toBeVisible();
    if (await menu.isVisible()) await page.keyboard.press('Escape');

    const updated = JSON.parse(original);
    updated.users.thanhpv.tools = updated.users.thanhpv.tools.map((entry) =>
      ['typing', 'hot'].includes(entry.id) ? { ...entry, enabled: false } : entry,
    );
    updated.users.thanhpv.courses = updated.users.thanhpv.courses.map((entry) =>
      entry.id === 'eviu' ? { ...entry, enabled: false } : entry,
    );

    await db.execute({
      sql: 'UPDATE study_catalog SET payload_json = ? WHERE id = ?',
      args: [JSON.stringify(updated), 'tab-config'],
    });

    await page.reload();
    await expect(page.locator('.app-shell')).toBeVisible();

    scope = await navScope();
    await expect(scope.getByRole('button', { name: /Instant Vocab/ })).toBeVisible();
    await expect(scope.getByRole('button', { name: /Typing Review/ })).toHaveCount(0);
    await expect(scope.getByRole('button', { name: /Multiple Choice/ })).toHaveCount(0);
    await expect(scope.getByText('Ôn tập', { exact: true })).toHaveCount(0);
    await expect(scope.getByRole('link', { name: /EVIU/ })).toHaveCount(0);
    await expect(scope.getByRole('link', { name: /English Foundation/ })).toBeVisible();
  } finally {
    await db.execute({
      sql: 'UPDATE study_catalog SET payload_json = ? WHERE id = ?',
      args: [original, 'tab-config'],
    });
    db.close();
  }
});

test('Quản lý menu dialog toggles tabs, saves to DB, and persists across reload', async ({
  page,
}) => {
  const db = createClient({
    url: pathToFileURL(resolve('.migration-artifacts/browser-test.db')).href,
  });
  const row = await db.execute({
    sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
    args: ['tab-config'],
  });
  const original = String(row.rows[0].payload_json);

  try {
    await page.goto('/');
    await expect(page.locator('.app-shell')).toBeVisible();

    const menu = page.getByRole('button', { name: 'Đổi công cụ học' });
    if (await menu.isVisible()) {
      await menu.click();
      await page
        .getByRole('dialog')
        .getByRole('button', { name: /Quản lý menu/ })
        .click();
    } else {
      await page
        .locator('.sidebar')
        .getByRole('button', { name: /Quản lý menu/ })
        .click();
    }

    const configDialog = page.getByRole('dialog', { name: 'Quản lý menu' });
    await expect(configDialog).toBeVisible();

    await configDialog.getByRole('checkbox', { name: /Typing Review/ }).uncheck();
    await configDialog.getByRole('checkbox', { name: /EVIU/ }).uncheck();
    await configDialog.getByRole('button', { name: 'Lưu cấu hình', exact: true }).click();
    await expect(configDialog).not.toBeVisible();

    const navScope = (await menu.isVisible())
      ? async () => {
          await menu.click();
          return page.getByRole('dialog');
        }
      : async () => page.locator('.sidebar');

    let scope = await navScope();
    await expect(scope.getByRole('button', { name: /Typing Review/ })).toHaveCount(0);
    await expect(scope.getByRole('link', { name: /EVIU/ })).toHaveCount(0);
    await expect(scope.getByRole('button', { name: /Quản lý menu/ })).toBeVisible();
    if (await menu.isVisible()) await page.keyboard.press('Escape');

    await page.reload();
    await expect(page.locator('.app-shell')).toBeVisible();
    scope = await navScope();
    await expect(scope.getByRole('button', { name: /Typing Review/ })).toHaveCount(0);
    await expect(scope.getByRole('link', { name: /EVIU/ })).toHaveCount(0);
  } finally {
    await db.execute({
      sql: 'UPDATE study_catalog SET payload_json = ? WHERE id = ?',
      args: [original, 'tab-config'],
    });
    db.close();
  }
});
