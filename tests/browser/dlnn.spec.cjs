const { test, expect, makeAuthToken } = require('./fixtures.cjs');

test('yentr can open both DLNN lessons and their quizzes', async ({ page, context }) => {
  await context.clearCookies();
  await context.addCookies([
    {
      name: 'kotoba-auth-token',
      value: makeAuthToken('yentr'),
      domain: '127.0.0.1',
      path: '/',
      httpOnly: true,
      sameSite: 'Strict',
    },
  ]);
  await page.goto('/dlnn/');
  await expect(page.getByRole('heading', { name: 'Dẫn luận ngôn ngữ', exact: true })).toBeVisible();
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.locator('.foundation-lesson')).toHaveCount(3);
    for (const label of ['Bài 4', 'Bài 5']) {
      await page.getByRole('button', { name: new RegExp(label) }).click();
      await expect(page.locator('.lesson-deck').first()).toBeVisible();
      await expect(page.locator('.lesson-error')).toHaveCount(0);
      await page.getByRole('button', { name: '← Danh sách bài học' }).click();
    }
  }
});

test('review answers open separately and the quiz can be answered', async ({ page, context }) => {
  await context.clearCookies();
  await context.addCookies([
    {
      name: 'kotoba-auth-token',
      value: makeAuthToken('yentr'),
      domain: '127.0.0.1',
      path: '/',
      httpOnly: true,
      sameSite: 'Strict',
    },
  ]);
  await page.goto('/dlnn/');
  await page.getByRole('button', { name: /Ôn tập cuối kỳ/ }).click();
  const details = page.locator('#lesson-output details');
  await expect(details).toHaveCount(30);
  await expect(details.first()).not.toHaveAttribute('open', '');
  await details.first().locator('summary').click();
  await expect(details.first()).toHaveAttribute('open', '');
  await expect(details.first()).toContainText('học sinh');
  await expect(details.nth(1)).not.toHaveAttribute('open', '');
  const deck = page.locator('.lesson-deck');
  await expect(deck).toHaveCount(1);
  await deck.locator('.lesson-option').filter({ hasText: /^học sinh$/ }).click();
  await expect(deck.locator('.lesson-option.is-correct')).toBeVisible();
  await expect(deck).toContainText('Học sinh là danh từ chính.');
  await page.setViewportSize({ width: 1280, height: 844 });
  await details.nth(29).locator('summary').click();
  await expect(details.nth(29)).toHaveAttribute('open', '');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator('.lesson-error')).toHaveCount(0);
});

test('DLNN catalog is restricted to yentr', async ({ context }) => {
  const response = await context.request.get('/api/v1/study-catalog/dlnn');
  expect(response.status()).toBe(403);
});
