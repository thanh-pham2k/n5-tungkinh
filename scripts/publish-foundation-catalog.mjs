import { createHash } from 'node:crypto';
import { createClient } from '@libsql/client';
import { loadAllFoundationPhases } from './foundation-catalog.mjs';

const expectedHost = process.argv[2];
const url = process.env.TURSO_DATABASE_URL;
if (
  !url ||
  !expectedHost ||
  new URL(url).hostname !== expectedHost ||
  !process.env.TURSO_AUTH_TOKEN
)
  throw new Error('Target must explicitly match the configured Turso hostname.');

const payload = JSON.stringify(await loadAllFoundationPhases());
const digest = (value) => createHash('sha256').update(value).digest('hex');
const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });

try {
  const transaction = await db.transaction('write');
  try {
    const existing = await transaction.execute({
      sql: 'SELECT id FROM study_catalog WHERE id = ?',
      args: ['english-foundation'],
    });
    if (!existing.rows.length) {
      await transaction.execute({
        sql: 'INSERT INTO study_catalog (id, payload_json, updated_at) VALUES (?, ?, ?)',
        args: ['english-foundation', payload, new Date().toISOString()],
      });
    } else {
      await transaction.execute({
        sql: 'UPDATE study_catalog SET payload_json = ?, updated_at = ? WHERE id = ?',
        args: [payload, new Date().toISOString(), 'english-foundation'],
      });
    }
    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
  const stored = await db.execute({
    sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
    args: ['english-foundation'],
  });
  if (digest(String(stored.rows[0]?.payload_json)) !== digest(payload))
    throw new Error('English Foundation catalog verification failed.');
  console.log('English Foundation catalog verified in Turso.');
} finally {
  db.close();
}
