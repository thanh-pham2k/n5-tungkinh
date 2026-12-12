const { test, expect, makeAuthToken } = require('./fixtures.cjs');

test('Phonology is accessible for yentr, opens lessons with quiz, and saves completion', async ({
  page,
  context,
}) => {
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

  await page.goto('/phonology/');
  await expect(page.getByRole('heading', { name: 'Âm vị học & Hình thái học' })).toBeVisible();
  await expect(page.locator('.foundation-lesson')).toHaveCount(29);
  const phases = page.locator('.foundation-phase');
  const firstPhase = phases.first();
  const toggle = firstPhase.locator('summary');
  const practice = phases.filter({ hasText: 'Phần 6: Luyện đề mẫu' });
  const practiceToggle = practice.locator('summary');
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.locator('.foundation-phase[open]')).toHaveCount(0);
    await expect(page.locator('.foundation-lesson:visible')).toHaveCount(0);
    await practiceToggle.click();
    await expect(page.locator('.foundation-lesson:visible')).toHaveCount(10);
    await expect(practice.getByRole('button', { name: /Dạng 1 –/ })).toBeVisible();
    await practiceToggle.press('Enter');
    await expect(page.locator('.foundation-lesson:visible')).toHaveCount(0);
  }
  const reading = page.locator('.course-reading');
  await practiceToggle.click();
  await practice.getByRole('button', { name: /Dạng 1 –/ }).click();
  const cards = reading.getByRole('region', { name: 'Bộ flipcard' });
  const card = cards.locator('.flipcard-face');
  await expect(card).toContainText('What is a syllabic consonant?');
  await expect(card.locator('br + em')).toHaveText('Phụ âm âm tiết là gì?');
  await card.click();
  await expect(card).toContainText('Phụ âm làm hạt nhân của âm tiết.');
  await cards.getByRole('button', { name: 'Tiếp →' }).click();
  await expect(card).toContainText('dưới phụ âm có nghĩa gì?');
  const related = reading.getByRole('link', { name: /Bài 05 – Cấu trúc âm tiết/ });
  await expect(related).toBeVisible();
  await related.click();
  await expect(
    reading.getByRole('heading', { name: /05 – The English Syllable/ }).first(),
  ).toBeVisible();
  await page.goBack();
  await expect(related).toBeVisible();
  await reading.getByRole('button', { name: '← Danh sách bài học' }).click();

  await toggle.click();
  await page.locator('.foundation-lesson').first().click();
  await expect(reading.locator('.lesson-deck').first()).toBeVisible();
  await expect(reading.getByText('bị dính CSS do copy từ giao diện ChatGPT')).toHaveCount(0);
  await expect(reading.locator('.mermaid-card svg').first()).toBeVisible();
  await expect(reading.locator('.lesson-error')).toHaveCount(0);

  await reading.getByRole('button', { name: 'Đánh dấu hoàn thành', exact: true }).click();
  await expect(reading.getByRole('button', { name: 'Bỏ đánh dấu hoàn thành' })).toBeVisible();

  await reading.getByRole('button', { name: '← Danh sách bài học' }).click();
  await page.reload();
  await toggle.click();
  await expect(page.getByRole('img', { name: 'Đã hoàn thành' })).toBeVisible();
});

test('thanhpv is blocked from /phonology/ and phonology catalog API', async ({ page }) => {
  await page.goto('/phonology/');
  await expect(page.getByText('Bạn không có quyền xem mục này.')).toBeVisible();
  const res = await page.request.get('/api/v1/study-catalog/phonology');
  expect(res.status()).toBe(403);
});
