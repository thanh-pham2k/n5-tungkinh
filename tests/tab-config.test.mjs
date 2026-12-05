import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveVisibleTabs } from '../src/services/tab-config.js';

const sampleTools = [
  { id: 'instant', name: 'Instant Vocab', group: 'Từ vựng' },
  { id: 'typing', name: 'Typing Review', group: 'Luyện câu' },
  { id: 'hot', name: 'Multiple Choice', group: 'Ôn tập' },
];

const sampleCourses = [
  ['eviu', '📚', 'EVIU', '/eviu/'],
  ['foundation', '📖', 'English Foundation', '/foundation/'],
];

test('resolveVisibleTabs returns all tabs when tabConfig is null or undefined', () => {
  assert.deepEqual(resolveVisibleTabs(null, sampleTools, sampleCourses), {
    tools: sampleTools,
    courses: sampleCourses,
  });
  assert.deepEqual(resolveVisibleTabs(undefined, sampleTools, sampleCourses), {
    tools: sampleTools,
    courses: sampleCourses,
  });
});

test('resolveVisibleTabs hides disabled tools and courses while preserving enabled ones', () => {
  const config = {
    tools: [
      { id: 'instant', enabled: true },
      { id: 'typing', enabled: false },
      { id: 'hot', enabled: false },
    ],
    courses: [
      { id: 'eviu', enabled: false },
      { id: 'foundation', enabled: true },
    ],
  };

  const result = resolveVisibleTabs(config, sampleTools, sampleCourses);
  assert.deepEqual(
    result.tools.map((t) => t.id),
    ['instant'],
  );
  assert.deepEqual(
    result.courses.map(([id]) => id),
    ['foundation'],
  );
});
