import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import {
  loadAllFoundationPhases,
  loadFoundationCatalog,
  loadPhase2Catalog,
  loadPhase3Catalog,
  loadPhase4Catalog,
} from '../scripts/foundation-catalog.mjs';
import parser from '../src/services/lesson-parser.cjs';

function verifyLessons(lessons, expectedCount) {
  assert.equal(lessons.length, expectedCount);
  assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, lessons.length);
  for (const lesson of lessons) {
    const blocks = parser.parse(lesson.source);
    assert.deepEqual(
      blocks.filter((block) => block.type === 'error'),
      [],
      lesson.id,
    );
    const quizzes = blocks
      .filter((block) => block.type === 'deck')
      .flatMap((block) => block.quizzes);
    const isCheckpoint = lesson.id.includes('checkpoint');
    const isExtra = lesson.module === 'extra';
    if (isCheckpoint) assert.ok(quizzes.length >= 30, lesson.id);
    else if (!isExtra) assert.ok(quizzes.length >= 10, lesson.id);
    for (const deck of blocks.filter((block) => block.type === 'deck')) {
      const types = deck.quizzes.map((quiz) => quiz.type);
      const order = ['single_choice', 'word_order', 'typing'];
      assert.deepEqual(
        types,
        [...types].sort((a, b) => order.indexOf(a) - order.indexOf(b)),
      );
    }
    for (const quiz of quizzes.filter((item) => item.type === 'single_choice')) {
      assert.equal(
        new Set(quiz.options.map((option) => option.trim().toLocaleLowerCase())).size,
        quiz.options.length,
        quiz.id,
      );
      assert.ok(quiz.explanation.trim(), quiz.id);
    }
    for (const quiz of quizzes.filter((item) => item.type === 'typing')) {
      const match = quiz.question.match(/(?:xáo|sentence):\s*(.*)/i);
      assert.ok(match && match[1].includes(' / '), quiz.id);
      const words = (text) =>
        text
          .normalize('NFKC')
          .toLowerCase()
          .replace(/[^\p{L}\p{N}]+/gu, ' ')
          .trim()
          .split(/\s+/)
          .sort();
      assert.deepEqual(words(match[1]), words(quiz.answer), quiz.id);
    }
    for (const quiz of quizzes.filter((item) => item.type === 'word_order')) {
      const normalize = (text) =>
        text
          .toLowerCase()
          .replace(/[^\p{L}\p{N}]+/gu, ' ')
          .trim()
          .replace(/\s+/g, ' ');
      assert.deepEqual(
        normalize(quiz.tokens.join(' ')).split(' ').sort(),
        normalize(quiz.answer).split(' ').sort(),
        quiz.id,
      );
    }
    assert.doesNotMatch(lesson.source, /`audio:[^`]+`/i, lesson.id);
  }
}

test('Foundation Phase 1 lessons contain valid ordered quizzes and no audio prompts', async () => {
  const lessons = await loadFoundationCatalog();
  verifyLessons(lessons, 56);
});

test('Foundation Phase 2 lessons contain valid ordered quizzes and no audio prompts', async () => {
  const lessons = await loadPhase2Catalog();
  verifyLessons(lessons, 69);
});

test('Foundation Phase 3 lessons contain valid ordered quizzes and no audio prompts', async () => {
  const lessons = await loadPhase3Catalog();
  assert.equal(lessons.length, 75);
  for (const lesson of lessons) {
    const blocks = parser.parse(lesson.source);
    assert.deepEqual(
      blocks.filter((block) => block.type === 'error'),
      [],
      lesson.id,
    );
    assert.doesNotMatch(lesson.source, /`audio:[^`]+`/i, lesson.id);
  }
});

test('Foundation Phase 4 lessons contain valid ordered quizzes and no audio prompts', async () => {
  const lessons = await loadPhase4Catalog();
  assert.equal(lessons.length, 59);
  for (const lesson of lessons) {
    const blocks = parser.parse(lesson.source);
    assert.deepEqual(
      blocks.filter((block) => block.type === 'error'),
      [],
      lesson.id,
    );
    assert.doesNotMatch(lesson.source, /`audio:[^`]+`/i, lesson.id);
  }
});

test('all quiz IDs across foundation catalog are globally unique', async () => {
  const allLessons = await loadAllFoundationPhases();
  const allQuizIds = allLessons
    .flatMap((l) =>
      parser
        .parse(l.source)
        .filter((b) => b.type === 'deck')
        .flatMap((b) => b.quizzes),
    )
    .map((q) => q.id);
  assert.equal(new Set(allQuizIds).size, allQuizIds.length);
});

test('Each phase has a self-assessment across reading speaking and writing', async () => {
  const one = (await loadFoundationCatalog()).find((item) => item.id === 'm4-checkpoint');
  const two = (await loadPhase2Catalog()).find((item) => item.id === 'p2-m6-checkpoint');
  for (const lesson of [one, two]) {
    for (const section of ['**Đọc:**', '**Viết:**', '**Nói:**'])
      assert.ok(lesson.source.includes(section), `${lesson.id}: ${section}`);
  }
});

test('everyday language targets have both instruction and an exercise', async () => {
  const lessons = await loadPhase2Catalog();
  for (const [id, patterns] of [
    ['p2-m7-u07', ['want to', 'need to']],
    ['p2-m9-u06', ['plan to']],
    ['p2-m9-u07', ['hope to']],
  ]) {
    const lesson = lessons.find((item) => item.id === id);
    const blocks = parser.parse(lesson.source);
    const quizzes = blocks
      .filter((block) => block.type === 'deck')
      .flatMap((block) => block.quizzes);
    for (const phrase of patterns) {
      assert.ok(lesson.source.includes(phrase), `${id}: instruction for ${phrase}`);
      assert.ok(
        quizzes.some((quiz) =>
          [quiz.question, quiz.answer, quiz.explanation, ...(quiz.options || [])]
            .filter((value) => typeof value === 'string')
            .some((value) => value.toLowerCase().includes(phrase)),
        ),
        `${id}: exercise for ${phrase}`,
      );
    }
  }
});

test('all Phase 1 split lessons focus on one unit with objective and practice deck', async () => {
  const lessons = await loadFoundationCatalog();
  const units = lessons.filter((item) => !item.id.includes('checkpoint'));
  assert.equal(units.length, 52);
  for (const lesson of units) {
    const blocks = parser.parse(lesson.source);
    const decks = blocks.filter((block) => block.type === 'deck');
    assert.ok(decks.length >= 1, `${lesson.id} should have at least 1 deck`);
    assert.ok(lesson.source.includes('## Mục tiêu'), `${lesson.id} has objective heading`);
  }
});

test('all Foundation lessons show reading passages directly without hidden transcripts or empty Audio headings', async () => {
  const lessons = await loadAllFoundationPhases();
  for (const lesson of lessons) {
    assert.doesNotMatch(
      lesson.source,
      /<summary>[^<]*transcript/i,
      `${lesson.id} should not hide transcripts`,
    );
    assert.doesNotMatch(
      lesson.source,
      /^###\s*Audio\b/im,
      `${lesson.id} should not leave empty Audio headings`,
    );
  }
  const m6Checkpoint = lessons.find((item) => item.id === 'p2-m6-checkpoint');
  assert.ok(m6Checkpoint, 'p2-m6-checkpoint exists');
  const passageIdx = m6Checkpoint.source.indexOf("Hi, I'm Mai.");
  const quizIdx = m6Checkpoint.source.indexOf('p2-cp-m6-extra-read-1');
  assert.ok(
    passageIdx !== -1 && passageIdx < quizIdx,
    'p2-m6-checkpoint shows Mai passage before quiz',
  );
});

test('Phase 2 extra speaking presentation includes video, 6 sentences, and local media files', async () => {
  const lessons = await loadPhase2Catalog();
  const extra = lessons.find((item) => item.id === 'p2-extra-speaking-01');
  assert.ok(extra, 'p2-extra-speaking-01 exists');
  assert.equal(extra.module, 'extra');
  assert.ok(extra.presentation?.videoUrl, 'has videoUrl');
  assert.equal(extra.presentation.sentences.length, 6);
  assert.ok(existsSync(`public${extra.presentation.videoUrl}`), 'webm video exists');
  for (const sentence of extra.presentation.sentences) {
    assert.ok(sentence.audioUrl, 'sentence has audioUrl');
    assert.ok(existsSync(`public${sentence.audioUrl}`), `${sentence.audioUrl} exists`);
  }
});
