const { test, expect } = require('./fixtures.cjs');

test('Projects presentation offers video and 12 selectable spoken sentences', async ({ page }) => {
  await page.goto('/?tool=speaking');
  await page
    .getByRole('region', { name: 'Speaking Questions' })
    .getByLabel('Chủ đề')
    .selectOption({ label: '30% · Projects & Technical Experience — Dự án và kinh nghiệm' });
  const presentation = page.getByRole('region', { name: 'Video và luyện nghe theo câu' });
  await expect(presentation).toBeVisible();
  await expect(presentation.locator('video')).toHaveAttribute(
    'src',
    '/media/speaking/projects-technical.webm',
  );
  await expect(presentation.locator('li')).toHaveCount(12);
  await expect(presentation).toContainText('I built the application using React and Next.js.');
  await expect(presentation.locator('li').first().locator('input')).toBeChecked();
  await presentation.locator('li').first().locator('input').uncheck();
  await expect(presentation.locator('li').first().locator('input')).not.toBeChecked();
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  const videoResponse = await page.request.get('/media/speaking/projects-technical.webm');
  expect(videoResponse.status()).toBe(200);
  expect(videoResponse.headers()['content-type']).toContain('video');
  const audioResponse = await page.request.get('/media/speaking/projects-technical/s01.wav');
  expect(audioResponse.status()).toBe(200);
});
