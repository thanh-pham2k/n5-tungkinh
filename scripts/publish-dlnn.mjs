import { createClient } from '@libsql/client';
import { loadDlnnCatalog } from './dlnn-catalog.mjs';

const expectedHost = process.argv[2];
const url = process.env.TURSO_DATABASE_URL;
if (
  !url ||
  !process.env.TURSO_AUTH_TOKEN ||
  !expectedHost ||
  new URL(url).hostname !== expectedHost
)
  throw new Error('Target must explicitly match the configured Turso hostname.');
const payload = JSON.stringify(await loadDlnnCatalog());
const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
try {
  const tx = await db.transaction('write');
  try {
    const old = await tx.execute({
      sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
      args: ['dlnn'],
    });
    const previous = old.rows.length ? String(old.rows[0].payload_json) : null;
    const next = JSON.parse(payload);
    if (previous && previous !== payload) {
      const oldCatalog = JSON.parse(previous);
      if (
        !Array.isArray(oldCatalog) ||
        oldCatalog.length !== 2 ||
        JSON.stringify(oldCatalog) !== JSON.stringify(next.slice(0, 2))
      )
        throw new Error(
          'Existing DLNN catalog differs from the expected two lessons; no changes made.',
        );
      await tx.execute({
        sql: 'UPDATE study_catalog SET payload_json = ?, updated_at = ? WHERE id = ?',
        args: [payload, new Date().toISOString(), 'dlnn'],
      });
    }
    if (!old.rows.length)
      await tx.execute({
        sql: 'INSERT INTO study_catalog (id, payload_json, updated_at) VALUES (?, ?, ?)',
        args: ['dlnn', payload, new Date().toISOString()],
      });
    await tx.commit();
  } catch (err) {
    await tx.rollback();
    throw err;
  }
  const stored = await db.execute({
    sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
    args: ['dlnn'],
  });
  if (stored.rows[0]?.payload_json !== payload)
    throw new Error('DLNN catalog verification failed.');
  console.log('DLNN: lessons and review verified in Turso.');
} finally {
  db.close();
}
