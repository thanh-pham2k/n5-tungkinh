import test from 'node:test';
import assert from 'node:assert/strict';
import parser from '../src/services/lesson-parser.cjs';
import { loadPhonologyCatalog } from '../scripts/phonology-catalog.mjs';

test('Phonology catalog contains 29 distinct valid lessons in the agreed order', async () => {
  const lessons = await loadPhonologyCatalog();
  assert.equal(lessons.length, 29);
  assert.equal(new Set(lessons.map((l) => l.id)).size, 29);
  assert.deepEqual(
    lessons.map((l) => l.order),
    Array.from({ length: 29 }, (_, idx) => idx + 1),
  );
  assert.equal(lessons[0].id, 'phon-01');
  assert.equal(lessons[18].id, 'phon-19');
  const practice = lessons.slice(19);
  assert.deepEqual(
    practice.map(({ phase }) => phase),
    Array(10).fill(6),
  );
  const questionCounts = practice.map(({ source }) => {
    const [theory, flashcards, quizHeading, deck] = parser.parse(source);
    assert.match(theory.content, /## Thẻ ôn nhanh/);
    assert.equal(flashcards.type, 'flipcards');
    assert.ok(flashcards.cards.length >= 5);
    assert.ok(flashcards.cards.every(({ front }) => /.+<br><em>.+<\/em>/.test(front)));
    assert.match(quizHeading.content, /## Luyện tập/);
    assert.match(theory.content, /## Tóm tắt lý thuyết/);
    assert.equal(deck.type, 'deck');
    return deck.quizzes.length;
  });
  assert.deepEqual(questionCounts, [10, 25, 20, 25, 20, 10, 30, 15, 20, 25]);
});
