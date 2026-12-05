import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPhonologyCatalog } from '../scripts/phonology-catalog.mjs';

test('Phonology catalog contains 19 distinct valid lessons in the agreed order', async () => {
  const lessons = await loadPhonologyCatalog();
  assert.equal(lessons.length, 19);
  assert.equal(new Set(lessons.map((l) => l.id)).size, 19);
  assert.deepEqual(
    lessons.map((l) => l.order),
    Array.from({ length: 19 }, (_, idx) => idx + 1),
  );
  assert.equal(lessons[0].id, 'phon-01');
  assert.equal(lessons[18].id, 'phon-19');
});
