import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { parse } = require('../src/services/lesson-parser.cjs');

export async function loadPhonologyCatalog() {
  const manifest = JSON.parse(await readFile('docs/phonology/manifest.json', 'utf8'));
  if (manifest.length !== 19) {
    throw new Error('Phonology manifest must have 19 lessons.');
  }

  return Promise.all(
    manifest.map(async ({ file, ...item }) => {
      const source = await readFile(`docs/phonology/${file}`, 'utf8');
      const blocks = parse(source);
      if (!source.startsWith('# ') || blocks.some((block) => block.type === 'error')) {
        throw new Error(`Invalid Phonology lesson: ${item.id}`);
      }
      return { ...item, source };
    }),
  );
}
