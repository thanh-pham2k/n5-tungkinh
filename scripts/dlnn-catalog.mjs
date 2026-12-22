import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const { parse } = createRequire(import.meta.url)('../src/services/lesson-parser.cjs');

export async function loadDlnnCatalog() {
  const entries = [
    { id: 'dlnn-04', label: 'Bài 4', title: 'Ngữ pháp học', file: '04.md' },
    { id: 'dlnn-05', label: 'Bài 5', title: 'Kỹ năng viết câu tiếng Việt', file: '05.md' },
    {
      id: 'dlnn-review',
      label: 'Ôn tập cuối kỳ',
      title: '30 câu tự luận và trắc nghiệm',
      file: 'on-tap-cuoi-ky.md',
    },
  ];
  return Promise.all(
    entries.map(async ({ file, ...item }) => {
      const source = await readFile(`docs/dlnn/${file}`, 'utf8');
      const blocks = parse(source);
      if (
        !source.startsWith('# ') ||
        blocks.some((block) => block.type === 'error') ||
        !blocks.some((block) => block.type === 'deck')
      ) {
        throw new Error(`Invalid DLNN lesson: ${item.id}`);
      }
      return { ...item, source };
    }),
  );
}
