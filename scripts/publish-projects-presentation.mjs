import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createClient } from '@libsql/client';

const [mode, host, site] = process.argv.slice(2);
const url = process.env.TURSO_DATABASE_URL;
if (
  !['--dry-run', '--apply'].includes(mode) ||
  !url ||
  !process.env.TURSO_AUTH_TOKEN ||
  !host ||
  new URL(url).hostname !== host
)
  throw new Error('Use --dry-run or --apply with the exact configured Turso hostname.');
const presentation = JSON.parse(
  await readFile('docs/ielts/speaking/projects-technical-presentation.json', 'utf8'),
);
if (mode === '--apply') {
  if (!site || new URL(site).protocol !== 'https:')
    throw new Error('Provide the HTTPS site URL to verify deployed video and audio.');
  for (const path of [
    presentation.videoUrl,
    ...presentation.sentences.map((item) => item.audioUrl),
  ]) {
    const response = await fetch(new URL(path, site), { method: 'HEAD' });
    if (!response.ok || !/^(video|audio)\//.test(response.headers.get('content-type') || ''))
      throw new Error(
        `Asset is unavailable or invalid: ${path}; deploy assets before updating Turso.`,
      );
  }
}
const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
try {
  const result = await db.execute({
    sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
    args: ['ielts'],
  });
  if (!result.rows.length) throw new Error('IELTS catalog is missing.');
  const original = String(result.rows[0].payload_json);
  const data = JSON.parse(original);
  const matches = data.speaking.filter(
    (item) => item.topic === 'Projects & Technical Experience — Dự án và kinh nghiệm',
  );
  if (matches.length !== 1) throw new Error('Expected exactly one matching topic.');
  if (
    matches[0].presentation &&
    JSON.stringify(matches[0].presentation) !== JSON.stringify(presentation)
  )
    throw new Error('Topic already has a different presentation; refusing to overwrite.');
  matches[0].presentation = presentation;
  if (mode === '--apply' && JSON.stringify(data) !== original) {
    await mkdir('.migration-artifacts', { recursive: true });
    await writeFile(`.migration-artifacts/ielts-before-projects-${Date.now()}.json`, original, {
      flag: 'wx',
      mode: 0o600,
    });
    const update = await db.execute({
      sql: 'UPDATE study_catalog SET payload_json = ?, updated_at = ? WHERE id = ? AND payload_json = ?',
      args: [JSON.stringify(data), new Date().toISOString(), 'ielts', original],
    });
    if (update.rowsAffected !== 1)
      throw new Error('Catalog changed concurrently; no changes made.');
  }
  if (mode === '--apply') {
    const check = await db.execute({
      sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
      args: ['ielts'],
    });
    const saved = JSON.parse(String(check.rows[0].payload_json)).speaking.find(
      (item) => item.topic === matches[0].topic,
    );
    if (JSON.stringify(saved.presentation) !== JSON.stringify(presentation))
      throw new Error('Catalog read-back verification failed.');
  }
  console.log(
    `${mode}: presentation validated${mode === '--apply' ? ' and verified in Turso' : '; database not changed'}.`,
  );
} finally {
  db.close();
}
